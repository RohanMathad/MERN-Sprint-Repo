import { BlobServiceClient } from '@azure/storage-blob'

export const uploadImage = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No image file provided' })
        }

        const blobServiceClient = BlobServiceClient.fromConnectionString(process.env.AZURE_STORAGE_CONNECTION_STRING
        )

        const containerClient = blobServiceClient.getContainerClient(
            process.env.AZURE_CONTAINER_NAME
        )

        const blobName = `${Date.now()}-${req.file.originalname.replace(/\s+/g, '-')}`
        const blockBlobClient = containerClient.getBlockBlobClient(blobName);

        await blockBlobClient.uploadData(req.file.buffer, {
            blobHTTPHeaders: { blobContentType: req.file.mimetype },
        })

        return res.status(200).json({ imageUrl: blockBlobClient.url })
    } catch (err) {
        console.log('Azure upload error:', err)
        return res.status(500).json({ message: 'Failed to upload image' })
    }
}