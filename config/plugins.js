module.exports = ({ env }) => {
  const useCloudinary = Boolean(env('CLOUDINARY_NAME'));

  return {
    // Only username / email / password may be set at registration.
    // Without this, anyone registering could hand themselves userRole: 'admin'.
    'users-permissions': {
      config: {
        register: { allowedFields: [] },
        jwt: { expiresIn: '30d' },
      },
    },

    upload: useCloudinary
      ? {
          config: {
            provider: 'cloudinary',
            providerOptions: {
              cloud_name: env('CLOUDINARY_NAME'),
              api_key: env('CLOUDINARY_KEY'),
              api_secret: env('CLOUDINARY_SECRET'),
            },
            actionOptions: { upload: {}, uploadStream: {}, delete: {} },
          },
        }
      : { config: { sizeLimit: 5 * 1024 * 1024 } },
  };
};
