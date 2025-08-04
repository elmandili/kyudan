import Final from "../models/final_model.js";
import cloudinary from "../configs/cloudinary_config.js";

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
            cloudinary.uploader.upload_stream(
                { resource_type: "video", folder: "finals" },
                (error, result) => {
                    result ? resolve(result) : reject(error);
                }
            ).end(first_place_link_aikido.buffer);
        });

        const third_place_aikido = await new Promise((resolve, reject) => {
            cloudinary.uploader.upload_stream(
                { resource_type: "video", folder: "finals" },
                (error, result) => {
                    result ? resolve(result) : reject(error);
                }
            ).end(third_place_link_aikido.buffer);
        });

        // UPLOAD JODO FINALS
        const first_place_jodo = await new Promise((resolve, reject) => {
            cloudinary.uploader.upload_stream(
                { resource_type: "video", folder: "finals" },
                (error, result) => {
                    result ? resolve(result) : reject(error);
                }
            ).end(first_place_link_jodo.buffer);
        });

        const third_place_jodo = await new Promise((resolve, reject) => {
            cloudinary.uploader.upload_stream(
                { resource_type: "video", folder: "finals" },
                (error, result) => {
                    result ? resolve(result) : reject(error);
                }
            ).end(third_place_link_jodo.buffer);
        });

        // UPLOAD IAIDO FINALS
        const first_place_iaido = await new Promise((resolve, reject) => {
            cloudinary.uploader.upload_stream(
                { resource_type: "video", folder: "finals" },
                (error, result) => {
                    result ? resolve(result) : reject(error);
                }
            ).end(first_place_link_iaido.buffer);
        });

        const third_place_iaido = await new Promise((resolve, reject) => {
            cloudinary.uploader.upload_stream(
                { resource_type: "video", folder: "finals" },
                (error, result) => {
                    result ? resolve(result) : reject(error);
                }
            ).end(third_place_link_iaido.buffer);
        });


        const dateObj = new Date(req.body.date);
        req.body.date = dateObj.toISOString().slice(0, 10);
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


function Extract_Public_ID(url) {
    try {
        const parts = url.split('/'); // Split by /
        const fileName = parts.pop().split('.')[0]; // Get last part, remove .mp4
        const folder = parts[parts.length - 1]; // Should be 'finals'
        return `${folder}/${fileName}`; // e.g., 'finals/xyz123'
    } catch (err) {
        return null;
    }
}

export const remove = async (req, res) => {
    try {
        const id = req.params.id;

        const final = await Final.findById(id);
        if (!final) {
            return res.status(404).json("No final is found");
        }

        // All the Cloudinary URL fields
        const videoFields = [
            'first_place_link_aikido',
            'third_place_link_aikido',
            'first_place_link_jodo',
            'third_place_link_jodo',
            'first_place_link_iaido',
            'third_place_link_iaido'
        ];

        for (const field of videoFields) {
            const url = final[field];
            const publicId = Extract_Public_ID(url);
            if (publicId) {
                await cloudinary.uploader.destroy(publicId, { resource_type: 'video' });
                console.log("video with public id : ", publicId, " is deleted");
            }
        }

        await Final.findByIdAndDelete(id);
        return res.status(200).json("Final deleted along with its videos");
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};