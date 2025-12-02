const axios = require('axios');
require("dotenv").config();

const HUBSPOT_TOKEN = process.env.HUBSPOT_TOKEN;
const compId = '200366993107'
const getAllCompanies = async () => {
    try {
        const res = await axios.get('https://api.hubapi.com/crm/v3/objects/companies',
            {
                headers: {
                    Authorization: `Bearer ${HUBSPOT_TOKEN}`,
                    "Content-Type": 'application/json',
                }
            }
        )
        console.log("Companies fetched successfully:");
        console.log("All companies ====>", res.data);
    } catch (error) { 
        console.log('error =========>', error.message);

    }
}

const getSingleCompany = async () => {
    try {
        const res = await axios.get(`https://api.hubapi.com/crm/v3/objects/companies/${compId}`,
            {
                headers: {
                    Authorization: `Bearer ${HUBSPOT_TOKEN}`,
                    "Content-Type": 'application/json',
                }
            }
        )
        console.log("Companies fetched successfully:");
        console.log("Single company ====>", res.data);
    } catch (error) {
        console.log('error =========>', error.message);

    }
}

const createComapny = async () => {
    const newCompany = {
        properties: {
            name: "Mudassir Tech Solutions Pvt Ltd",
            domain: "mudassirtechsolutions.com",
        }
    }
    try {
        const res = await axios.post("https://api.hubapi.com/crm/v3/objects/companies",
            newCompany,
            {
                headers: {
                    Authorization: `Bearer ${HUBSPOT_TOKEN}`,
                    "Content-Type": "application/json",
                },
            })
        console.log("Company created successfully:");
        console.log("Created Company ====>", res.data);
    } catch (error) {
        if (error && error.status == 409) {
            console.log('error.message=========>', error.message);
        }
    }
}

getAllCompanies()
getSingleCompany()
// createComapny()