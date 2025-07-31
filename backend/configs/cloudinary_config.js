import {v2 as cloudianry} from 'cloudinary'
import dotenv from 'dotenv'

dotenv.config();

cloudianry.config({
    secure: true,
    cloud_name: "di7s8y6pm",
    api_key: "692238596557959",
    api_secret: "S5k94v2wpsGj_sceRnrCbr8oom4"
})

export default cloudianry