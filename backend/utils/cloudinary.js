import { v2 as cloudinary } from 'cloudinary';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configure Cloudinary
cloudinary.config({
    cloud_name: "dtufb2qe4",
    api_key: "531592213397152",
    api_secret: "3opeiJb0qO7rXKRK3cFUKiMzTxY"
});

export default cloudinary;