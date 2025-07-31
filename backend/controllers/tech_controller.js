import cloudianry from '../configs/cloudinary_config.js';
import Tech from '../models/tech_model.js'

export const create = async (req, res) => {
    try {
        if (req.file) {
            const result = await new Promise((resolve, reject) => {
                const stream = cloudianry.uploader.upload_stream(
                    { resource_type: "video", folder: "tech_videos" },
                    (error, result) => {
                        if (result) resolve(result);
                        else reject(error);
                    }
                );
                stream.end(req.file.buffer);
            });
            req.body.video_link = result.secure_url;
        } else {
            return res.status(400).json({ message: "Video file is required" });
        }

        const tech = new Tech(req.body);
        await tech.save();
        return res.status(201).json({ message: "Technique is created" });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};



export const update = async (req, res) => {
    try {
        const id = req.params.id
        const exist = Tech.findById(id);
        if (!exist) {
            return res.status(404).json("no technique is found");
        }

        await Tech.findByIdAndUpdate(id, req.body);
        return res.status(201).json("tech is updated");
    } catch (error) {
        res.status(400).json(error);
    }
}

export const remove = async (req, res) => {
    try {
        const id = req.params.id;

        const exist = Tech.findById(id);
        if (!exist) {
            return res.status(404).json("no technique is found");
        }

        await Tech.findOneAndDelete(id);
        return res.status(201).json("message is created");
    } catch (error) {
        res.status(400).json(error);
    }
}





