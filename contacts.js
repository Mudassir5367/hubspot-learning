const axios = require('axios');
require("dotenv").config();

const HUBSPOT_TOKEN = process.env.HUBSPOT_TOKEN;
const allContacts = async() => {
    try {
        // console.log('process ====>', process.env);
        
        const response = await axios.get(`https://api.hubapi.com/crm/v3/objects/contacts`,
            {
                headers:{
                    Authorization:`Bearer ${HUBSPOT_TOKEN}`,
                    "Content-Type": 'application/json',
                },
            }
        )
        console.log("Contacts fetched successfully:");
        console.log('all contacts ====>',response.data);
    } catch (error) {
        console.log('error==>', error);
        
    }
    
}

const singleContact = async() => {
    try {
        const response = await axios.get(`https://api.hubapi.com/crm/v3/objects/contacts/${process.env.contactId}`,
            {
                headers:{
                    Authorization:`Bearer ${HUBSPOT_TOKEN}`,
                    "Content-Type": 'application/json',
                },
            }
        )
        console.log("Contacts fetched successfully:");
        console.log('single contact ====>',response.data);
    } catch (error) {
        console.log('error==>', error);
        
    }
    
}

const createContacts = async() => {
const newContact = {
    properties : {
        firstname: "Mudassir",
        lastname: "Hussain",
        email: "mudassir@test.com",
        phone: "0300-1234567"
    },
}; 
try {
    const res = await axios.post(
    "https://api.hubapi.com/crm/v3/objects/contacts", newContact,
    {
        headers:{
            Authorization: `Bearer ${HUBSPOT_TOKEN}`,
            "Content-Type": "application/json",
        }
    }
)
    console.log("Contact created successfully:");
    console.log("Created Contact ====>", res.data);
} catch (error) {
    console.log('error status create contact error ===>>', error.status);
    if(error && error.status == 409){
        console.log('error.message=========>',error.message);
        
    }    
}
}

// allContacts()
// singleContact()
createContacts()
