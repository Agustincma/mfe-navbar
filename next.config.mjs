import NextFederationPlugin from '@module-federation/nextjs-mf';

const nextConfig = {
  webpack(config) {
    config.plugins.push(
      new NextFederationPlugin({
        name: 'loan',
        filename: 'static/chunks/remoteEntry.js',
        exposes: {
        },
        remotes: {
            loan:'loan@http://localhost:3002/_next/static/chunks/remoteEntry.js'
        },
        shared: {
          react: { singleton: true, requiredVersion: false },
          'react-dom': { singleton: true, requiredVersion: false },
        },
      })
    );
    return config;
  },
};

export default nextConfig;
