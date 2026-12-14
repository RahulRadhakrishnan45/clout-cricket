import cloudinary from "../config/cloudinary";

const uploadToCloudinary = (
    fileBuffer: Buffer
): Promise<any> => {
    return new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream(
            {
                folder: "clout-cricket/products",
                resource_type: "image",
            },
            (error, result) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(result);
                }
            }
        ).end(fileBuffer);
    });
};

export default uploadToCloudinary;