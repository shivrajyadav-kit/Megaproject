import {ApiResponse} from "../utils/api-response.js"

const healthcheck = async (req, res) => {
    try{
      console.log("Logic for connecting with database")
    res.status(200).json(new ApiResponse(200, { 
        message:
        "Server is running"}));
    }catch(error) {

    }
};

export { healthcheck };