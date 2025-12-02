const axios = require('axios');
require("dotenv").config();

const HUBSPOT_TOKEN = process.env.HUBSPOT_TOKEN;
const compId = '227975776994';

const associationWithCompany = async (companyId, contactId) => {
 try {
    const url = `https://api.hubapi.com/crm/v4/objects/companies/${companyId}/associations/contacts/${contactId}`;

    const body = [
  {
    "associationCategory": "HUBSPOT_DEFINED",
    "associationTypeId": 280
  }
]

    const response = await axios.put(url, body, {
      headers: {
        Authorization: `Bearer ${HUBSPOT_TOKEN}`,
        "Content-Type": "application/json"
      }
    });

    console.log("Associated successfully:");
    console.log(response.data);

  } catch (err) {
    console.log("ERROR:", err.response?.data || err.message); 
  }
}
// associationWithCompany(
//   "227975776994",
//   "340215025391",
//   2 // Replace with your ACTUAL associationTypeId
// );


// GET associations with contacts

const getContactsAssociations = async(companyId) => {
try {
        const url = `https://api.hubapi.com/crm/v4/objects/companies/${companyId}/associations/contacts`;
        const res = await axios.get(url, {
        headers:{
        Authorization: `Bearer ${HUBSPOT_TOKEN}`,
        "Content-Type": "application/json",
            }
        })
        console.log("Company → Contact Associations:");
        console.log('response ==============>', res.data);
        
} catch (error) {
    console.log('error ---------->', error.message)
}
}

// associationWithCompany(compId, process.env.contactId);
getContactsAssociations(compId)