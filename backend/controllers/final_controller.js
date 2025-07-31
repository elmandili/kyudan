import Final from "../models/final_model.js";
import cloudianry from "../configs/cloudinary_config.js";

export const create = async (req, res) => {
    try {
        console.log("fetched");

        const first_place_link_aikido = req.files['first_place_aikido']?.[0];
        const third_place_link_aikido = req.files['third_place_aikido']?.[0];

        const first_place_link_jodo = req.files['first_place_jodo']?.[0];
        const third_place_link_jodo = req.files['third_place_jodo']?.[0];

        const first_place_link_iaido = req.files['first_place_iaido']?.[0];
        const third_place_link_iaido = req.files['third_place_iaido']?.[0];



        

        console.log("exist");

        // UPLOAD AIKIDO FINALS
        const first_place_aikido = await new Promise((resolve, reject) => {
            cloudianry.uploader.upload_stream(
                { resource_type: "video", folder: "finals" },
                (error, result) => {
                    result ? resolve(result) : reject(error);
                }
            ).end(first_place_link_aikido.buffer);
        });

        const third_place_aikido = await new Promise((resolve, reject) => {
            cloudianry.uploader.upload_stream(
                { resource_type: "video", folder: "finals" },
                (error, result) => {
                    result ? resolve(result) : reject(error);
                }
            ).end(third_place_link_aikido.buffer);
        });

        // UPLOAD JODO FINALS
        const first_place_jodo = await new Promise((resolve, reject) => {
            cloudianry.uploader.upload_stream(
                { resource_type: "video", folder: "finals" },
                (error, result) => {
                    result ? resolve(result) : reject(error);
                }
            ).end(first_place_link_jodo.buffer);
        });

        const third_place_jodo = await new Promise((resolve, reject) => {
            cloudianry.uploader.upload_stream(
                { resource_type: "video", folder: "finals" },
                (error, result) => {
                    result ? resolve(result) : reject(error);
                }
            ).end(third_place_link_jodo.buffer);
        });

        // UPLOAD IAIDO FINALS
        const first_place_iaido = await new Promise((resolve, reject) => {
            cloudianry.uploader.upload_stream(
                { resource_type: "video", folder: "finals" },
                (error, result) => {
                    result ? resolve(result) : reject(error);
                }
            ).end(first_place_link_iaido.buffer);
        });

        const third_place_iaido = await new Promise((resolve, reject) => {
            cloudianry.uploader.upload_stream(
                { resource_type: "video", folder: "finals" },
                (error, result) => {
                    result ? resolve(result) : reject(error);
                }
            ).end(third_place_link_iaido.buffer);
        });


        req.body.first_place_link_aikido = first_place_aikido.secure_url;
        req.body.third_place_link_aikido = third_place_aikido.secure_url;

        req.body.first_place_link_jodo = first_place_jodo.secure_url;
        req.body.third_place_link_jodo = third_place_jodo.secure_url;

        req.body.first_place_link_iaido = first_place_iaido.secure_url;
        req.body.third_place_link_iaido = third_place_iaido.secure_url;

        const final = new Final(req.body);
        await final.save();

        return res.status(201).json({ message: "Final created successfully" });
    } catch (error) {
        console.error(error);
        res.status(400).json({ message: error.message || "Upload failed" });
    }
};



export const update = async (req, res) => {
    try {
        const id = req.params.id
        const exist = Final.findById(id);
        if (!exist) {
            return res.status(404).json("no technique is found");
        }

        await Final.findByIdAndUpdate(id, req.body);
        return res.status(201).json("final is updated");
    } catch (error) {
        res.status(400).json(error);
    }
}

export const remove = async (req, res) => {
    try {
        const id = req.params.id;

        const exist = Final.findById(id);
        if (!exist) {
            return res.status(404).json("no technique is found");
        }

        await Final.findOneAndDelete(id);
        return res.status(201).json("message is created");
    } catch (error) {
        res.status(400).json(error);
    }
}