/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    // Service URLs from the previous site map to their nearest 2027 catalogue service
    const moved = {
      'cloud-devops': 'hybrid-cloud-landing-zones',
      'datacenter-infrastructure': 'infrastructure-hci-data-centre',
      'container-platforms': 'openshift-everywhere',
      'vmware-offramp': 'cloud-migration-app-modernisation',
      'application-modernisation': 'cloud-migration-app-modernisation',
      'security-devsecops': 'automation-iac-devsecops',
      'managed-services': 'managed-hybrid-cloud-operations',
      'sovereign-ai-cloud': 'sovereign-ai-platform',
    };
    return Object.entries(moved).map(([from, to]) => ({
      source: `/services/${from}`,
      destination: `/services/${to}`,
      permanent: true,
    }));
  },
};

export default nextConfig;
