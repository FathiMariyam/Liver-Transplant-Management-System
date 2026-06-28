import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Loginpage from "./Components/Loginpage/Loginpage";
import Transplantsurgeon from './Components/User/Transplantsurgeon';
import AddeditTS from './Components/User/AddeditTS';
import ViewTS from './Components/User/ViewTS';
import Recipientcenter from './Components/User/Recipientcenter';
import AddeditRC from './Components/User/AddeditRC';
import ViewRC from './Components/User/ViewRC';
import Transplantcoordinator from './Components/User/Transplantcoordinator';
import AddeditTC from './Components/User/AddeditTC';
import ViewTC from './Components/User/ViewTC';
import Recipient from './Components/Recipient/Recipient';
import Addedit from './Components/Recipient/Addedit';
import View from './Components/Recipient/View';
import ViewR from './Components/RecipientCenter/ViewR'
import Donor from './Components/Donor/Donor';
import DAddedit from './Components/Donor/DAddedit';
import DView from './Components/Donor/DView';
import ViewD from './Components/TransplantCoordinator/TCView'
import RCpage from './Components/User/NTS/RCpage';
import Donorpage from './Components/User/NTS/Donorpage';
import OperatedDonors from './Components/User/NTS/operatedDonors';
import DashboardNTC from './Components/Dashboard/DashboardNTC';
import DashboardRC from './Components/Dashboard/DashboardRC';
import DashboardTC from './Components/Dashboard/DashboardTC';
import DashboardTS from './Components/Dashboard/DashboardTS';
import DetailsTC from './Components/TransplantCoordinator/Details';
import DetailsRC from './Components/RecipientCenter/RCDetails';
import DetailsTS from './Components/Transplant Surgeon/TSDetails';
import CreateUser from './Components/User/NTS/CreateUser';
import PotentialRecipients from './Components/User/NTS/PotentialRecipients';
import NotificationSystem from './Components/User/NTS/Notification';
import './App.css'
import ViewRecipient from './Components/Transplant Surgeon/Recipients';
import ViewDonor from './Components/Transplant Surgeon/Donor';
import Users from './Components/User/NTS/Users';
import EditUser from './Components/User/NTS/EditUser';
import SendMessageNTC from './Components/Message/MessageFormNTC';
import MessageListNTC from './Components/Message/MessageListNTC';
import SendMessageTS from './Components/Message/MessageFormTS';
import MessageListTS from './Components/Message/MessageListTS';
import SurgeryDetails from './Components/Transplant Surgeon/SurgeryDetails';
import AddeditSurgery from './Components/Transplant Surgeon/AddSurgeryDetails';
import Report from './Components/User/NTS/TransplantReport';


const App = () => {
  const isAuthenticated = () => !!localStorage.getItem('token');
  const getRole = () => {
      const token = localStorage.getItem('token');
      if (!token) return null;

      const { role } = JSON.parse(atob(token.split('.')[1])); // Decode JWT payload
      return role;
  };
  return (
    <div>
    <ToastContainer position='top-center'/>
      <Router>
        <Routes>
          <Route path="/" element={<Loginpage />} />
          <Route path="/login" element={<Loginpage />} />
          <Route path="/TS" element={<Transplantsurgeon />} />
          <Route path="/AddTS" element={<AddeditTS />} />
          <Route path="/Update/:id" element={<AddeditTS />} />
          <Route path="/view/:id" element={<ViewTS />} />
          <Route path="/RC" element={<Recipientcenter />} />
          <Route path="/AddRC" element={<AddeditRC />} />
          <Route path="/Update-RC/:id" element={<AddeditRC />} />
          <Route path="/view-RC/:id" element={<ViewRC />} />
          <Route path="/TC" element={<Transplantcoordinator />} />
          <Route path="/AddTC" element={<AddeditTC />} />
          <Route path="/Update-TC/:id" element={<AddeditTC />} />
          <Route path="/view-TC/:id" element={<ViewTC />} />
          <Route path="/Recipient" element={<Recipient />} />
          <Route path="/AddRecipient" element={<Addedit />} />
          <Route path="/Update-R/:id" element={<Addedit />} />
          <Route path="/view-R/:id" element={<View />} />
          <Route path="/view-RT/:id" element={<ViewR />} />
          <Route path="/Donor" element={<Donor />} />
          <Route path="/AddDonor" element={<DAddedit />} />
          <Route path="/Update-D/:id" element={<DAddedit />} />
          <Route path="/view-D/:id" element={<DView />} />
          <Route path="/view-Donor/:id" element={<ViewD />} />
          <Route path="/RCpage" element={<RCpage />} />
          <Route path="/Dpage" element={<Donorpage />} />
          <Route path="/dashboard/NTC" element={<DashboardNTC />} />
          <Route path="/dashboard/TC" element={<DashboardTC />} />
          <Route path="/dashboard/RC" element={<DashboardRC />} />
          <Route path="/dashboard/TS" element={<DashboardTS />} />
          <Route path="/Details/TC" element={<DetailsTC />} />
          <Route path="/Details/RC" element={<DetailsRC />} />
          <Route path="/Details/TS" element={<DetailsTS />} />
          <Route path="/CreateUser" element={<CreateUser />} />
          <Route path="/PotentialRecipient" element={<PotentialRecipients />} />
          <Route path="/Notification" element={<NotificationSystem />} />
          <Route path="/ViewRecipient" element={<ViewRecipient />} />
          <Route path="/ViewDonor" element={<ViewDonor />} />
          <Route path="/Users" element={<Users />} />
          <Route path="/Update-U/:id" element={<EditUser />} />
          <Route path="/SendMessageNTC" element={<SendMessageNTC />} />
          <Route path="/MessageListNTC" element={<MessageListNTC />} />
          <Route path="/SendMessageTS" element={<SendMessageTS />} />
          <Route path="/MessageListTS" element={<MessageListTS />} />
          <Route path="/SurgeryDetails" element={<SurgeryDetails />} />
          <Route path="/AddSurgery" element={<AddeditSurgery />} />
          <Route path="/Update-Surgery/:id" element={<AddeditSurgery />} />
          <Route path="/Report" element={<Report />} />
          <Route path='/OperatedDonors' element={<OperatedDonors />} />
        </Routes>
      </Router>
    </div>
    
  );
}

export default App;
