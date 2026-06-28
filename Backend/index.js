require('dotenv').config();
const express = require("express");
const bodyParser = require("body-parser");
const mysql = require("mysql2");
const cors = require("cors");
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const WebSocket = require('ws');
const nodemailer = require('nodemailer');
const app = express();


const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Mezail@123",
    database: "project"
});

app.use(cors());
app.use(express.json());
app.use(bodyParser.urlencoded({extended: true}));


const JWT_SECRET = process.env.JWT_SECRET;

const wss = new WebSocket.Server({ port: 8080 });
let wsClients = [];

// WebSocket connection
wss.on('connection', (ws) => {
    console.log('New client connected');
    wsClients.push(ws);
    ws.on('close', () => {
        console.log('Client disconnected');
        wsClients = wsClients.filter(client => client !== ws);
    });
});

// Function to broadcast messages to all connected clients
const broadcastMessage = (message) => {
    console.log('Broadcasting message:', message);
    wsClients.forEach(client => {
        if (client.readyState === WebSocket.OPEN) {
            client.send(JSON.stringify(message));
        }
    });
};

// Listen for new donor additions
const checkNewDonors = () => {
    let lastCheckTime = new Date();

    setInterval(() => {
        db.query('SELECT * FROM donors WHERE created_at > ?', [lastCheckTime], (err, results) => {
            if (err) throw err;
            if (results.length > 0) {
                results.forEach(donor => {
                    broadcastMessage({ type: 'new_donor', donor });
                });
                lastCheckTime = new Date();
            }
        });
    }, 10000); // Check every 10 seconds
};

checkNewDonors();

const authenticateJWT = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (authHeader) {
        const token = authHeader.split(' ')[1];
        jwt.verify(token, JWT_SECRET, (err, user) => {
            if (err) {
                console.error('Token verification failed', err);
                return res.sendStatus(403);
            }
            req.user = user;
            next();
        });
    } else {
        console.error('Authorization header not found');
        res.sendStatus(401);
    }
};

const authorizeRoles = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            console.error('User role not authorized', req.user.role);
            return res.sendStatus(403);
        }
        next();
    };
};

const transporter = nodemailer.createTransport({
    service: 'gmail', // Example using Gmail, replace with your email service
    auth: {
        user: 'mariyamezail@gmail.com',
        pass: 'Mezail@123'
    }
});

// Function to send email
const sendEmail = async (to, subject, text) => {
    const mailOptions = {
        from: 'mariyamezail@gmail.com',
        to: to,
        subject: subject,
        text: text
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log('Email sent successfully');
    } catch (error) {
        console.error('Error sending email:', error);
    }
};

/*Login*/
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;

    db.query('SELECT * FROM users WHERE email = ?', [email], async (err, results) => {
        if (err) throw err;
        if (results.length === 0) return res.sendStatus(401);

        const user = results[0];
        const match = await bcrypt.compare(password, user.password);
        if (!match) return res.sendStatus(401);

        const token = jwt.sign({ id: user.id, email: user.email, role: user.role, SPID: user.SPID }, JWT_SECRET, { expiresIn: '1h' });
        res.json({ token, role: user.role, SPID: user.SPID });
    });
});

/*NTC adding users*/
app.post('/api/users', authenticateJWT, authorizeRoles('admin'), async (req, res) => {
    const { email, password, role, SPID } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    db.query('INSERT INTO users (email, password, role, SPID) VALUES (?, ?, ?, ?)', [email, hashedPassword, role, SPID], (err, result) => {
        if (err) {
            console.error('Error inserting user:', err);
            return res.status(500).json({ error: 'Database error' });
        }
        res.sendStatus(201);
    });
});

// Get Total Active Users by Role
app.get('/api/users/active/:role', async (req, res) => {
    try {
      const role = req.params.role;
      const sql = 'SELECT COUNT(*) AS count FROM users WHERE role = ?';
      const [rows] = await db.promise().query(sql, [role]); // Using promise() for async/await
  
      res.json({ count: rows[0].count });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Error fetching active users' });
    }
  });

/*getting recipient count*/
  app.get('/api/recipients-count', authenticateJWT, authorizeRoles('admin'), (req, res) => {
    const query = `
        SELECT RCID, COUNT(*) AS recipientCount
        FROM recipients
        GROUP BY RCID
    `;

    db.query(query, (err, results) => {
        if (err) {
            console.error('Error fetching recipient counts:', err);
            return res.status(500).json({ error: 'Database error' });
        }
        res.json(results);
    });
});

/*getting donor count*/
app.get('/api/donors-count', authenticateJWT, authorizeRoles('admin'), (req, res) => {
    const query = `
        SELECT TCID, COUNT(*) AS donorCount
        FROM donors
        GROUP BY TCID
    `;

    db.query(query, (err, results) => {
        if (err) {
            console.error('Error fetching donor counts:', err);
            return res.status(500).json({ error: 'Database error' });
        }
        res.json(results);
    });
});

const bloodTypeCompatibility = {
    'O': ['O', 'A', 'B', 'AB'],
    'A': ['A', 'AB'],
    'B': ['B', 'AB'],
    'AB': ['AB']
};

app.get('/api/match-recipients/:donorId', authenticateJWT, async (req, res) => {
    const { donorId } = req.params;

    // Fetch donor details (only required columns)
    const donorQuery = 'SELECT DID, Blood_Group, Weight FROM donors WHERE DID = ?';
    db.query(donorQuery, [donorId], (err, donorResults) => {
        if (err) return res.status(500).json({ error: err.message });
        if (donorResults.length === 0) return res.status(404).json({ error: 'Donor not found' });

        const donor = donorResults[0];
        const compatibleBloodTypes = bloodTypeCompatibility[donor.Blood_Group];

        // Convert donor weight to a number
        const donorWeight = parseFloat(donor.Weight);
        if (isNaN(donorWeight)) {
            return res.status(400).json({ error: 'Invalid donor weight' });
        }

        // Example size matching logic: recipients within 20% size range of the donor
        const sizeLowerLimit = donorWeight * 0.8;
        const sizeUpperLimit = donorWeight * 1.2;

        console.log('Compatible Blood Types:', compatibleBloodTypes);
        console.log('Size Lower Limit:', sizeLowerLimit);
        console.log('Size Upper Limit:', sizeUpperLimit);

        // Fetch recipients with matching blood type and appropriate size
        const recipientQuery = `
            SELECT * FROM recipients 
            WHERE Blood_Group IN (?) 
            AND Weight BETWEEN ? AND ? 
            ORDER BY MELDScore DESC`;

        db.query(recipientQuery, [compatibleBloodTypes, sizeLowerLimit, sizeUpperLimit], (err, recipientResults) => {
            if (err) {
                console.error('SQL Error:', err.message);
                return res.status(500).json({ error: err.message });
            }

            res.json(recipientResults);
        });
    });
});

// API to get recipient details for the logged-in recipient center
app.get('/api/recipients', authenticateJWT, (req, res) => {
    const SPID = req.user.SPID;

    db.query('SELECT RID, RName, Sex, Age, Blood_Group FROM recipients WHERE RCID = ?', [SPID], (err, results) => {
        if (err) {
            return res.status(500).send(err);
        }
        res.json(results);
    });
});
// API to delete recipient details for the logged-in recipient center
app.delete('/api/recipients/:id', authenticateJWT, authorizeRoles('recipient_center'), (req, res) => {
    const recipientId = req.params.id;

    db.query('DELETE FROM recipients WHERE RID = ?', [recipientId], (err, result) => {
        if (err) {
            return res.status(500).send(err);
        }
        if (result.affectedRows === 0) {
            return res.status(404).send('Recipient not found');
        }
        res.sendStatus(204);
    });
});

// Check if RID exists
app.get('/api-RT/check-rid/:rid', (req, res) => {
    const { rid } = req.params;
    const query = 'SELECT COUNT(*) as count FROM recipients WHERE RID = ?';
    
    db.query(query, [rid], (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        const exists = results[0].count > 0;
        res.json({ exists });
    });
});

// Check if DID exists
app.get('/api-D/check-did/:did', (req, res) => {
    const { did } = req.params;
    const query = 'SELECT COUNT(*) as count FROM donors WHERE DID = ?';
    
    db.query(query, [did], (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        const exists = results[0].count > 0;
        res.json({ exists });
    });
});

// API to get donor details for the logged-in transplant coordinator
app.get('/api/donors', authenticateJWT, (req, res) => {
    const SPID = req.user.SPID;

    db.query('SELECT DID, DName, Sex, Age, Blood_Group FROM donors WHERE TCID = ?', [SPID], (err, results) => {
        if (err) {
            return res.status(500).send(err);
        }
        res.json(results);
    });
});

// API to delete donor details for the logged-in transplant coordinator
app.delete('/api/donors/:id', authenticateJWT, authorizeRoles('transplant_coordinator'), (req, res) => {
    const donorId = req.params.id;

    db.query('DELETE FROM donors WHERE DID = ?', [donorId], (err, result) => {
        if (err) {
            return res.status(500).send(err);
        }
        if (result.affectedRows === 0) {
            return res.status(404).send('Donor not found');
        }
        res.sendStatus(204);
    });
});

// Backend route to get TC details by SPID
app.get('/api-TC/get/:spid', (req, res) => {
    const spid = req.params.spid;
    const query = 'SELECT * FROM transplantcoordinator WHERE TCID = ?';
    
    db.query(query, [spid], (err, results) => {
      if (err) {
        return res.status(500).send(err);
      }
      res.send(results);
    });
  });

// Backend route to get RC details by SPID
app.get('/api-RC/get/:spid', (req, res) => {
    const spid = req.params.spid;
    const query = 'SELECT * FROM recipientcenter WHERE RCID = ?';
    
    db.query(query, [spid], (err, results) => {
      if (err) {
        return res.status(500).send(err);
      }
      res.send(results);
    });
  });
 
// Backend route to get TS details by SPID
  app.get('/api-TS/get/:spid', (req, res) => {
    const spid = req.params.spid;
    const query = `SELECT ts.TSID, ts.RegisterNo, ts.TName, ts.Availability, ts.YearOfExperience, ts.AreasOfExpertise, ts.SurgicalSkills,
                    u.email, u.password 
                FROM transplantsurgeon ts
                Join users u
                ON ts.TSID = u.SPID
                WHERE ts.TSID = ?`;
    
    db.query(query, [spid], (err, results) => {
      if (err) {
        return res.status(500).send(err);
      }
      res.send(results);
    });
  });

/*registering users*/
  app.get('/api/recipient-centers', async (req, res) => {
    const sqlGet = "SELECT RCID, Hospital FROM recipientcenter";
    db.query(sqlGet, (error, result) => {
        res.send(result);
    });
  });

  app.get('/api/donors', async (req, res) => {
    const sqlGet = "SELECT TCID, Hospital FROM transplantcoordinator";
    db.query(sqlGet, (error, result) => {
        res.send(result);
    });
  });

/* APIs for users */
app.get("/api-U/get", authenticateJWT, authorizeRoles('admin'),(req, res) => {
    const sqlGet = "SELECT SPID, email, role FROM users";
    db.query(sqlGet, (error, result) => {
        res.send(result);
    });
});

app.delete('/api-U/remove/:id', (req, res) => {
    const { id } = req.params;
    const sqlRemove = "DELETE FROM users WHERE SPID = ?";
    db.query(sqlRemove, [id], (error, result) => {
        if (error) {
            console.log(error);
        }
    }); 
});

app.get("/api-U/get/:id", authenticateJWT, authorizeRoles('admin'), (req, res) => {
    const { id } = req.params;
        const sqlGet = "SELECT email, password, role, SPID FROM users WHERE SPID = ?";
        db.query(sqlGet, [id], (error, result) => {
            if (error) {
                console.log(error);
            }
            res.send(result);
        });
    });

    app.put("/api-U/put/:id", async (req, res) => {
        const { id } = req.params;
        const { email, password, role, SPID } = req.body;
    
        try {
            // Hash the password
            const hashedPassword = await bcrypt.hash(password, 10);
    
            const sqlUpdate = "UPDATE users SET email = ?, password = ?, role = ?, SPID = ? WHERE SPID = ?";
            db.query(sqlUpdate, [email, hashedPassword, role, SPID, id], (error, result) => {
                if (error) {
                    console.log(error);
                    res.status(500).send('Error updating user');
                    return;
                }
                res.send(result);
            });
        } catch (error) {
            console.error(error);
            res.status(500).send('Error hashing password');
        }
    });
    
// Send a message
 app.post('/messages', async (req, res) => {
    const { sender_id, receiver_id, message } = req.body;
    try {
        db.query('INSERT INTO messages (sender_id, receiver_id, message) VALUES (?, ?, ?)', [sender_id, receiver_id, message]);
        res.status(201).send('Message sent');
    } catch (error) {
        res.status(500).send('Error sending message');
    }
});
    
app.get('/messages/:userId', (req, res) => {
    const { userId } = req.params;
    console.log(`Fetching messages for userId: ${userId}`);

    const query = 'SELECT * FROM messages WHERE receiver_id = ? OR sender_id = ?';
    db.query(query, [userId, userId], (error, results) => {
        if (error) {
            console.error('Error fetching messages:', error);
            res.status(500).send('Error fetching messages');
        } else {
            console.log('Fetched messages:', results);
            res.status(200).json(results);
        }
    });
});

/*APIs for Surgery */
app.get('/api-Surgery/get', authenticateJWT, (req, res) => {
    const SPID = req.user.SPID;

    db.query('SELECT SurgeryID, RID, DID, TransplantUnit, SurgeryDate, Status FROM surgeries WHERE TSID = ?', [SPID], (err, results) => {
        if (err) {
            return res.status(500).send(err);
        }
        res.json(results);
    });
});

app.post("/api-Surgery/post", (req, res) => {
    const { SurgeryID, RID, DID, TSID, TransplantUnit, SurgeryDate, Complications, Status } = req.body;
    const sqlInsert = "INSERT INTO surgeries (SurgeryID, RID, DID, TSID, TransplantUnit, SurgeryDate, Complications, Status) VALUES (?, ?, ?, ?, ?, ?, ?)";
    db.query(sqlInsert, [SurgeryID, RID, DID, TSID, TransplantUnit, SurgeryDate, Complications, Status], (error, result) => {
        if (error) {
            console.log(error);
        }
    }); 
});

app.delete('/api-Surgery/remove/:id', authenticateJWT, (req, res) => {
    const { id } = req.params;
    const SPID = req.user.SPID; // Assuming the JWT contains the SPID of the user

    // Verify if the surgery belongs to the user (optional, based on your use case)
    db.query('SELECT * FROM surgeries WHERE SurgeryID = ? AND TSID = ?', [id, SPID], (err, result) => {
        if (err) {
            return res.status(500).send(err);
        }

        if (result.length === 0) {
            return res.status(404).send('Surgery not found or you do not have permission to delete it');
        }

        // If found, proceed to delete
        db.query('DELETE FROM surgeries WHERE SurgeryID = ?', [id], (err, result) => {
            if (err) {
                return res.status(500).send(err);
            }
            res.send('Surgery deleted successfully');
        });
    });
});

app.get("/api-Surgery/get/:id", (req, res) => {
    const { id } = req.params;
        const sqlGet = "SELECT * FROM surgeries WHERE SurgeryID = ?";
        db.query(sqlGet, [id], (error, result) => {
            if (error) {
                console.log(error);
            }
            res.send(result);
        });
    });

app.put("/api-Surgery/put/:id", (req, res) => {
    const { id } = req.params;
    const { SurgeryID, RID, DID, TSID, TransplantUnit, SurgeryDate, Complications, Status } = req.body;
    const sqlUpdate = "UPDATE surgeries SET SurgeryID = ?, RID = ?, DID = ?, TSID = ?, TransplantUnit = ?, SurgeryDate = ?, Complications = ?, Status = ? WHERE SurgeryID = ?";
        db.query(sqlUpdate, [SurgeryID, RID, DID, TSID, TransplantUnit, SurgeryDate, Complications, Status, id], (error, result) => {
            if (error) {
                console.log(error);
            }
            res.send(result);
        });
    });

/*API for report */

app.get('/report', (req, res) => {
    db.query('SELECT COUNT(*) AS totalTransplants FROM surgeries', (err, totalTransplants) => {
        if (err) {
            console.error('Error generating report:', err);
            return res.status(500).send('Error generating report');
        }
        
        db.query('SELECT COUNT(*) AS successfulTransplants FROM surgeries WHERE Status = "Success"', (err, successfulTransplants) => {
            if (err) {
                console.error('Error generating report:', err);
                return res.status(500).send('Error generating report');
            }
            
            db.query('SELECT COUNT(*) AS unsuccessfulTransplants FROM surgeries WHERE Status = "Unsuccess"', (err, unsuccessfulTransplants) => {
                if (err) {
                    console.error('Error generating report:', err);
                    return res.status(500).send('Error generating report');
                }
                
                db.query('SELECT COUNT(*) AS waitlistCount FROM recipients', (err, waitlistCount) => {
                    if (err) {
                        console.error('Error generating report:', err);
                        return res.status(500).send('Error generating report');
                    }
                    
                    const report = {
                        totalTransplants: totalTransplants[0].totalTransplants,
                        successfulTransplants: successfulTransplants[0].successfulTransplants,
                        unsuccessfulTransplants: unsuccessfulTransplants[0].unsuccessfulTransplants,
                        waitlistCount: waitlistCount[0].waitlistCount
                    };
                    
                    res.json(report);
                });
            });
        });
    });
});

/* APIs for TS */
app.get("/api/get", (req, res) => {
    const sqlGet = "SELECT * FROM transplantsurgeon";
    db.query(sqlGet, (error, result) => {
        res.send(result);
    });
});

app.post("/api/post", (req, res) => {
    const { TSID, RegisterNo, TName, Email, Availability, YearOfExperience, AreasOfExpertise, SurgicalSkills} = req.body;
    const sqlInsert = "INSERT INTO transplantsurgeon (TSID, RegisterNo, TName, Email, Availability, YearOfExperience, AreasOfEXpertise, SurgicalSkills) VALUES (?, ?, ?, ?, ?, ?, ?, ?)";
    db.query(sqlInsert, [TSID, RegisterNo, TName, Email, Availability, YearOfExperience, AreasOfExpertise, SurgicalSkills], (error, result) => {
        if (error) {
            console.log(error);
        }
    }); 
});

app.delete('/api/remove/:id', (req, res) => {
    const { id } = req.params;
    const sqlRemove = "DELETE FROM transplantsurgeon WHERE TSID = ?";
    db.query(sqlRemove, [id], (error, result) => {
        if (error) {
            console.log(error);
        }
    }); 
});

app.get("/api/get/:id", (req, res) => {
const { id } = req.params;
    const sqlGet = "SELECT * FROM transplantsurgeon WHERE TSID = ?";
    db.query(sqlGet, [id], (error, result) => {
        if (error) {
            console.log(error);
        }
        res.send(result);
    });
});

app.put("/api/put/:id", (req, res) => {
    const { id } = req.params;
    const { TSID, RegisterNo, TName, Email, Availability, YearOfExperience, AreasOfExpertise, SurgicalSkills } = req.body;
        const sqlUpdate = "UPDATE transplantsurgeon SET TSID = ?, RegisterNo = ?, TName = ?, Email = ?, Availability = ?, YearOfExperience = ?, AreasOfExpertise = ?, SurgicalSkills = ? WHERE TSID = ?";
        db.query(sqlUpdate, [TSID, RegisterNo, TName, Email, Availability, YearOfExperience, AreasOfExpertise, SurgicalSkills, id], (error, result) => {
            if (error) {
                console.log(error);
            }
            res.send(result);
        });
    });

/* Apis for RC */
app.get("/api-RC/get", (req, res) => {
    const sqlGet = "SELECT * FROM recipientcenter";
    db.query(sqlGet, (error, result) => {
        res.send(result);
    });
});


app.post("/api-RC/post", (req, res) => {
    const { RCID, Hospital, Address, ContactNo, Email} = req.body;
    const sqlInsert = "INSERT INTO recipientcenter (RCID, Hospital, Address, ContactNo, Email) VALUES (?, ?, ?, ?, ?)";
    db.query(sqlInsert, [RCID, Hospital, Address, ContactNo, Email], (error, result) => {
        if (error) {
            console.log(error);
        }
    }); 
});

app.delete('/api-RC/remove/:id', (req, res) => {
    const { id } = req.params;
    const sqlRemove = "DELETE FROM recipientcenter WHERE RCID = ?";
    db.query(sqlRemove, [id], (error, result) => {
        if (error) {
            console.log(error);
        }
    }); 
});

app.get("/api-RC/get/:id", (req, res) => {
    const { id } = req.params;
        const sqlGet = "SELECT * FROM recipientcenter WHERE RCID = ?";
        db.query(sqlGet, [id], (error, result) => {
            if (error) {
                console.log(error);
            }
            res.send(result);
        });
    });

    app.put("/api-RC/put/:id", (req, res) => {
        const { id } = req.params;
        const { RCID, Hospital, Address, ContactNo, Email } = req.body;
            const sqlUpdate = "UPDATE recipientcenter SET RCID = ?, Hospital = ?, Address = ?, ContactNo = ?, Email = ? WHERE RCID = ?";
            db.query(sqlUpdate, [RCID, Hospital, Address, ContactNo, Email, id], (error, result) => {
                if (error) {
                    console.log(error);
                }
                res.send(result);
            });
        });

/* Apis for TC */
app.get("/api-TC/get", (req, res) => {
    const sqlGet = "SELECT * FROM transplantcoordinator";
    db.query(sqlGet, (error, result) => {
        res.send(result);
    });
});

app.post("/api-TC/post", (req, res) => {
    const { TCID, TName, Hospital, ContactNo, Email} = req.body;
    const sqlInsert = "INSERT INTO transplantcoordinator (TCID, TName, Hospital, ContactNo, Email) VALUES (?, ?, ?, ?, ?)";
    db.query(sqlInsert, [TCID, TName, Hospital, ContactNo, Email], (error, result) => {
        if (error) {
            console.log(error);
        }
    }); 
});

app.delete('/api-TC/remove/:id', (req, res) => {
    const { id } = req.params;
    const sqlRemove = "DELETE FROM transplantcoordinator WHERE TCID = ?";
    db.query(sqlRemove, [id], (error, result) => {
        if (error) {
            console.log(error);
        }
    }); 
});

app.get("/api-TC/get/:id", (req, res) => {
    const { id } = req.params;
        const sqlGet = "SELECT * FROM transplantcoordinator WHERE TCID = ?";
        db.query(sqlGet, [id], (error, result) => {
            if (error) {
                console.log(error);
            }
            res.send(result);
        });
    });

    app.put("/api-TC/put/:id", (req, res) => {
        const { id } = req.params;
        const { TCID, TName, Hospital, ContactNo, Email } = req.body;
            const sqlUpdate = "UPDATE transplantcoordinator SET TCID = ?, TName = ?, Hospital = ?, ContactNo = ?, Email = ? WHERE TCID = ?";
            db.query(sqlUpdate, [TCID, TName, Hospital, ContactNo, Email, id], (error, result) => {
                if (error) {
                    console.log(error);
                }
                res.send(result);
            });
        });

/*APIs for Recipient*/
app.get("/api-R/get", (req, res) => {
    const query = `
    SELECT r.RID, r.RName, r.Sex, r.Age, 
        rm.Blood_Group
    FROM recipient r
    LEFT JOIN rmedical_info rm ON r.RID = rm.RID`;

    db.query(query, (error, results) => {
        if (error) {
            console.error(error);
            return res.status(500).send({ error: 'Error retrieving data from database' });
        }
        res.status(200).send(results);
    });
});
/*new using one table*/
app.get("/api-RT/get", (req, res) => {
    const sqlGet = "SELECT RID, RName, Sex, Age, Blood_Group, RCID FROM recipients";
    db.query(sqlGet, (error, result) => {
        res.send(result);
    });
});


/*new using one table*/
  app.post("/api-RT/post", (req, res) => {
    const { RID, RName, Address, ContactNo, Sex, DOB, Age,
        Blood_Group, Height, Weight, BMI, Waist, CFC, ILT, CHILDScore, MELDScore, Comorbidities,
        Cardio, Nephrologist, Nutrition, Physician, Psychiatrist, OMFSurgeon, Anesthetic, Endocrinologist, RCID } = req.body;
    const sqlInsert = 
    "INSERT INTO recipients (RID, RName, Address, ContactNo, Sex, DOB, Age, Blood_Group, Height, Weight, BMI, Waist, CFC, ILT, CHILDScore, MELDScore, Comorbidities, Cardio, Nephrologist, Nutrition, Physician, Psychiatrist, OMFSurgeon, Anesthetic, Endocrinologist, RCID) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
    db.query(sqlInsert, [ RID, RName, Address, ContactNo, Sex, DOB, Age,
        Blood_Group, Height, Weight, BMI, Waist, CFC, ILT, CHILDScore, MELDScore, Comorbidities,
        Cardio, Nephrologist, Nutrition, Physician, Psychiatrist, OMFSurgeon, Anesthetic, Endocrinologist, RCID], (error, result) => {
        if (error) {
            console.log(error);
        }
    }); 
});


/*new using one table*/
app.delete('/api-RT/remove/:id', (req, res) => {
    const { id } = req.params;
    const sqlRemove = "DELETE FROM recipients WHERE RID = ?";
    db.query(sqlRemove, [id], (error, result) => {
        if (error) {
            console.log(error);
        }
    }); 
});


/*new using one table*/
app.get("/api-RT/get/:id", (req, res) => {
    const { id } = req.params;
        const sqlGet = "SELECT * FROM recipients WHERE RID = ?";
        db.query(sqlGet, [id], (error, result) => {
            if (error) {
                console.log(error);
            }
            res.send(result);
        });
    });

app.put("/api-RT/put/:id", (req, res) => {
    const { id } = req.params;
    const { RID, RName, Address, ContactNo, Sex, DOB, Age,
        Blood_Group, Height, Weight, BMI, Waist, CFC, ILT, CHILDScore, MELDScore, Comorbidities,
        Cardio, Nephrologist, Nutrition, Physician, Psychiatrist, OMFSurgeon, Anesthetic, Endocrinologist } = req.body;
        const sqlUpdate = 
        "UPDATE recipients SET RID = ?, RName = ?, Address = ?, ContactNo = ?, Sex = ?, DOB = ?, Age = ?, Blood_Group = ?, Height = ?, Weight = ?, BMI = ?, Waist = ?, CFC = ?, ILT = ?, CHILDScore = ?, MELDScore = ?, Comorbidities = ?, Cardio = ?, Nephrologist = ?, Nutrition = ?, Physician = ?, Psychiatrist = ?, OMFSurgeon = ?, Anesthetic = ?, Endocrinologist = ? WHERE RID = ?";
        db.query(sqlUpdate, [RID, RName, Address, ContactNo, Sex, DOB, Age, 
            Blood_Group, Height, Weight, BMI, Waist, CFC, ILT, CHILDScore, MELDScore, Comorbidities, 
            Cardio, Nephrologist, Nutrition, Physician, Psychiatrist, OMFSurgeon, Anesthetic, Endocrinologist, id], (error, result) => {
            if (error) {
                console.log(error);
            }
            res.send(result);
        });
    });

/*APIs for donor*/
app.get("/api-OD/get", (req, res) => {
    const sqlGet = "SELECT DID, DName, Sex, Age, Blood_Group, TCID, Status FROM operateddonors";
    db.query(sqlGet, (error, result) => {
        res.send(result);
    });
});

/*API using one table*/
app.get("/api-D/get", (req, res) => {
    const sqlGet = "SELECT DID, DName, Sex, Age, Blood_Group, TCID FROM donors";
    db.query(sqlGet, (error, result) => {
        res.send(result);
    });
});


app.post("/api-D/post", (req, res) => {
    const { DID, date, Time, TCID, DName, ContactNo, Sex, DOB, Age,
        Hospital, Blood_Group, Height, Weight, BMI, Girth, COD,
        DOA, TOA, DV, TV, DBrainDeath, Time1st, Time2nd,
        AST, ALP, GGT, BILITotal, BILIDirect, BILIIndirect, CRP, SCR, Na, K, Bu, WBC, HB,
        HR, CVP, TEMP, CurrentBP, HypoTension, LowestBP, HyperTension, HighestBP, CardiacArrest, DownTime, RESPArrest, RDownTime,
        VDilution, VSDate, Vml, VUnits, NDilution, NSDate, Nml, NUnits, ADilution, ASDate, Aml, AUnits, OtherDrugs,
        BloodTrans, RedCells, FFP, Plats, UOLasthour, UOLast24, Infection, OG, Antibiotics, AI, Units, Smoker, CPD, PMH,
        PEEP, FiO2, SATs, Ph, PCO2, PO2, Bicarbonate, BE, Lactate,
        TotProtein, Phosphate, Glucose, Albumin, Ca, ALK_PHOS, ALT, Bilirubin, Amylase, Globulin, Mg, Urea, Creatinine, Plat, WCC, INR, APTT, Fibrinogen,
        Transfused, PreTransSample, HepBSrfcAntbdy, HepBCoreAntbdy, HepC, HIV, CMV, EBV, HTLV, TOXO, Syphilis} = req.body;
    const sqlInsert = 
    "INSERT INTO donors (DID, date, Time, TCID,DName, ContactNo, Sex, DOB, Age, Hospital, Blood_Group, Height, Weight, BMI, Girth, COD, DOA, TOA, DV, TV, DBrainDeath, Time1st, Time2nd, AST, ALP, GGT, BILITotal, BILIDirect, BILIIndirect, CRP, SCR, Na, K, Bu, WBC, HB, HR, CVP, TEMP, CurrentBP, HypoTension, LowestBP, HyperTension, HighestBP, CardiacArrest, DownTime, RESPArrest, RDownTime, VDilution, VSDate, Vml, VUnits, NDilution, NSDate, Nml, NUnits, ADilution, ASDate, Aml, AUnits, OtherDrugs,BloodTrans, RedCells, FFP, Plats, UOLasthour, UOLast24, Infection, OG, Antibiotics, AI, Units, Smoker, CPD, PMH,PEEP, FiO2, SATs, Ph, PCO2, PO2, Bicarbonate, BE, Lactate,TotProtein, Phosphate, Glucose, Albumin, Ca, ALK_PHOS, ALT, Bilirubin, Amylase, Globulin, Mg, Urea, Creatinine, Plat, WCC, INR, APTT, Fibrinogen,Transfused, PreTransSample, HepBSrfcAntbdy, HepBCoreAntbdy, HepC, HIV, CMV, EBV, HTLV, TOXO, Syphilis) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)";
    db.query(sqlInsert, [ DID, date, Time, TCID, DName, ContactNo, Sex, DOB, Age,
        Hospital, Blood_Group, Height, Weight, BMI, Girth, COD,
        DOA, TOA, DV, TV, DBrainDeath, Time1st, Time2nd,
        AST, ALP, GGT, BILITotal, BILIDirect, BILIIndirect, CRP, SCR, Na, K, Bu, WBC, HB,
        HR, CVP, TEMP, CurrentBP, HypoTension, LowestBP, HyperTension, HighestBP, CardiacArrest, DownTime, RESPArrest, RDownTime,
        VDilution, VSDate, Vml, VUnits, NDilution, NSDate, Nml, NUnits, ADilution, ASDate, Aml, AUnits, OtherDrugs,
        BloodTrans, RedCells, FFP, Plats, UOLasthour, UOLast24, Infection, OG, Antibiotics, AI, Units, Smoker, CPD, PMH,
        PEEP, FiO2, SATs, Ph, PCO2, PO2, Bicarbonate, BE, Lactate,
        TotProtein, Phosphate, Glucose, Albumin, Ca, ALK_PHOS, ALT, Bilirubin, Amylase, Globulin, Mg, Urea, Creatinine, Plat, WCC, INR, APTT, Fibrinogen,
        Transfused, PreTransSample, HepBSrfcAntbdy, HepBCoreAntbdy, HepC, HIV, CMV, EBV, HTLV, TOXO, Syphilis], (error, result) => {
        if (error) {
            console.log(error);
        }
        // Broadcast message to WebSocket clients
        const message = { type: 'new_donor', donor: donorData };
        broadcastMessage(message);

        res.status(201).send('Donor created successfully');
    }); 
});

app.delete('/api-D/remove/:id', (req, res) => {
    const { id } = req.params;
    const sqlRemove = "DELETE FROM donors WHERE DID = ?";
    db.query(sqlRemove, [id], (error, result) => {
        if (error) {
            console.log(error);
        }
    }); 
});

app.get("/api-D/get/:id", (req, res) => {
    const { id } = req.params;
        const sqlGet = "SELECT * FROM donors WHERE DID = ?";
        db.query(sqlGet, [id], (error, result) => {
            if (error) {
                console.log(error);
            }
            res.send(result);
        });
    });

    app.put("/api-D/put/:id", (req, res) => {
        const { id } = req.params;
        const { DID, date, Time, DName, ContactNo, Sex, DOB, Age,
            Hospital, Blood_Group, Height, Weight, BMI, Girth, COD,
            DOA, TOA, DV, TV, DBrainDeath, Time1st, Time2nd,
            AST, ALP, GGT, BILITotal, BILIDirect, BILIIndirect, CRP, SCR, Na, K, Bu, WBC, HB,
            HR, CVP, TEMP, CurrentBP, HypoTension, LowestBP, HyperTension, HighestBP, CardiacArrest, DownTime, RESPArrest, RDownTime,
            VDilution, VSDate, Vml, VUnits, NDilution, NSDate, Nml, NUnits, ADilution, ASDate, Aml, AUnits, OtherDrugs,
            BloodTrans, RedCells, FFP, Plats, UOLasthour, UOLast24, Infection, OG, Antibiotics, AI, Units, Smoker, CPD, PMH,
            PEEP, FiO2, SATs, Ph, PCO2, PO2, Bicarbonate, BE, Lactate,
            TotProtein, Phosphate, Glucose, Albumin, Ca, ALK_PHOS, ALT, Bilirubin, Amylase, Globulin, Mg, Urea, Creatinine, Plat, WCC, INR, APTT, Fibrinogen,
            Transfused, PreTransSample, HepBSrfcAntbdy, HepBCoreAntbdy, HepC, HIV, CMV, EBV, HTLV, TOXO, Syphilis } = req.body;
            const sqlUpdate = 
            "UPDATE donors SET DID=?, date=?, Time=?, DName=?, ContactNo=?, Sex=?, DOB=?, Age=?,Hospital=?, Blood_Group=?, Height=?, Weight=?, BMI=?, Girth=?, COD=?,DOA=?, TOA=?, DV=?, TV=?, DBrainDeath=?, Time1st=?, Time2nd=?,AST=?, ALP=?, GGT=?, BILITotal=?, BILIDirect=?, BILIIndirect=?, CRP=?, SCR=?, Na=?, K=?, Bu=?, WBC=?, HB=?,HR=?, CVP=?, TEMP=?, CurrentBP=?, HypoTension=?, LowestBP=?, HyperTension=?, HighestBP=?, CardiacArrest=?, DownTime=?, RESPArrest=?, RDownTime=?,VDilution=?, VSDate=?, Vml=?, Vunits=?, NDilution=?, NSDate=?, Nml=?, Nunits=?, ADilution=?, ASDate=?, Aml=?, Aunits=?, OtherDrugs=?,BloodTrans=?, RedCells=?, FFP=?, Plats=?, UOLasthour=?, UOLast24=?, Infection=?, OG=?, Antibiotics=?, AI=?, Units=?, Smoker=?, CPD=?, PMH=?,PEEP=?, FiO2=?, SATs=?, Ph=?, PCO2=?, PO2=?, Bicarbonate=?, BE=?, Lactate=?,TotProtein=?, Phosphate=?, Glucose=?, Albumin=?, Ca=?, ALK_PHOS=?, ALT=?, Bilirubin=?, Amylase=?, Globulin=?, Mg=?, Urea=?, Creatinine=?, Plat=?, WCC=?, INR=?, APTT=?, Fibrinogen=?,Transfused=?, PreTransSample=?, HepBSrfcAntbdy=?, HepBCoreAntbdy=?, HepC=?, HIV=?, CMV=?, EBV=?, HTLV=?, TOXO=?, Syphilis=? WHERE DID = ?";
            db.query(sqlUpdate, [DID, date, Time, DName, ContactNo, Sex, DOB, Age,
                Hospital, Blood_Group, Height, Weight, BMI, Girth, COD,
                DOA, TOA, DV, TV, DBrainDeath, Time1st, Time2nd,
                AST, ALP, GGT, BILITotal, BILIDirect, BILIIndirect, CRP, SCR, Na, K, Bu, WBC, HB,
                HR, CVP, TEMP, CurrentBP, HypoTension, LowestBP, HyperTension, HighestBP, CardiacArrest, DownTime, RESPArrest, RDownTime,
                VDilution, VSDate, Vml, VUnits, NDilution, NSDate, Nml, NUnits, ADilution, ASDate, Aml, AUnits, OtherDrugs,
                BloodTrans, RedCells, FFP, Plats, UOLasthour, UOLast24, Infection, OG, Antibiotics, AI, Units, Smoker, CPD, PMH,
                PEEP, FiO2, SATs, Ph, PCO2, PO2, Bicarbonate, BE, Lactate,
                TotProtein, Phosphate, Glucose, Albumin, Ca, ALK_PHOS, ALT, Bilirubin, Amylase, Globulin, Mg, Urea, Creatinine, Plat, WCC, INR, APTT, Fibrinogen,
                Transfused, PreTransSample, HepBSrfcAntbdy, HepBCoreAntbdy, HepC, HIV, CMV, EBV, HTLV, TOXO, Syphilis, id], (error, result) => {
                if (error) {
                    console.log(error);
                }
                res.send(result);
            });
        });


app.listen(5000, () => {
    console.log("Server is running on port 5000");
})