export interface Project {
  name: string;
  description: string;
  language: string;
  url: string;
  featured?: boolean;
}

export interface ProjectCategory {
  title: string;
  description: string;
  projects: Project[];
}

export const categories: ProjectCategory[] = [
  {
    title: 'Developer Tools',
    description: 'Utilities and interfaces for developers and power users.',
    projects: [
      {
        name: 'caddy-ui',
        description:
          'A modern web UI for managing Caddy server — edit configs, manage routes, tail logs, and configure logging.',
        language: 'JavaScript',
        url: 'https://github.com/zackwag/caddy-ui',
        featured: true,
      },
      {
        name: 'anticater-web',
        description:
          'Unofficial WebHID configurator for the ANTICATER VK-01 dial/macro-pad.',
        language: 'JavaScript',
        url: 'https://github.com/zackwag/anticater-web',
      },
      {
        name: 'DotBuddy',
        description:
          'A native macOS app to manage your shell aliases and environment variables.',
        language: 'Swift',
        url: 'https://github.com/zackwag/DotBuddy',
      },
      {
        name: 'mac-temp',
        description:
          'A lightweight CLI to read CPU and thermal sensor temperatures on Apple Silicon Macs via IOKit.',
        language: 'Objective-C',
        url: 'https://github.com/zackwag/mac-temp',
      },
      {
        name: 'sudo-touchid',
        description: 'Enable Touch ID for sudo on macOS.',
        language: 'Shell',
        url: 'https://github.com/zackwag/sudo-touchid',
      },
    ],
  },
  {
    title: 'Home Automation',
    description:
      'MQTT bridges and Home Assistant integrations for devices without native support.',
    projects: [
      {
        name: 'landbook-ha',
        description:
          'Home Assistant integration for Landbook smart home devices. Auto-discovers devices and maps TSL model properties to HA entities.',
        language: 'Python',
        url: 'https://github.com/zackwag/landbook-ha',
        featured: true,
      },
      {
        name: 'aeraforhome-ha',
        description:
          'Home Assistant integration for Aera for Home smart fragrance diffusers.',
        language: 'Python',
        url: 'https://github.com/zackwag/aeraforhome-ha',
      },
      {
        name: 'landbook-api',
        description:
          'Unofficial Python client for the Landbook smart home cloud API via REST and MQTT.',
        language: 'Python',
        url: 'https://github.com/zackwag/landbook-api',
      },
      {
        name: 'ecobeeAlerts2mqtt',
        description:
          'Bridges ecobee thermostat alerts and reminders to Home Assistant via MQTT discovery.',
        language: 'Python',
        url: 'https://github.com/zackwag/ecobeeAlerts2mqtt',
      },
      {
        name: 'nut2mqtt',
        description:
          'Bridges Network UPS Tools (NUT) to Home Assistant via MQTT Discovery.',
        language: 'Python',
        url: 'https://github.com/zackwag/nut2mqtt',
      },
      {
        name: 'ha-septa',
        description:
          'Home Assistant integration for SEPTA service alerts and departures.',
        language: 'Python',
        url: 'https://github.com/zackwag/ha-septa',
      },
      {
        name: 'ha-pgw',
        description:
          'Home Assistant integration for Philadelphia Gas Works (PGW).',
        language: 'Python',
        url: 'https://github.com/zackwag/ha-pgw',
      },
      {
        name: 'starling2mqtt',
        description:
          'Bridges Nest devices on a Starling Home Hub to Home Assistant via MQTT Discovery.',
        language: 'Python',
        url: 'https://github.com/zackwag/starling2mqtt',
      },
      {
        name: 'ha-persistent-notify-badge',
        description:
          'Persists HA notifications to storage, restores on reboot, and sends iOS badge counts.',
        language: 'Python',
        url: 'https://github.com/zackwag/ha-persistent-notify-badge',
      },
      {
        name: 'photosync',
        description: 'Syncs an iCloud Photo Album to a Skylight frame.',
        language: 'Swift',
        url: 'https://github.com/zackwag/photosync',
      },
    ],
  },
  {
    title: 'Media',
    description:
      'Tools for managing home media servers, IPTV, and streaming services.',
    projects: [
      {
        name: 'criterion-bridge',
        description:
          'Serves the Criterion Channel 24/7 stream and guide to Channels DVR.',
        language: 'Go',
        url: 'https://github.com/zackwag/criterion-bridge',
      },
      {
        name: 'iptv-catalog',
        description:
          'Browse iptv-org channels, build custom playlists, and serve M3U/XMLTV URLs for Channels DVR.',
        language: 'TypeScript',
        url: 'https://github.com/zackwag/iptv-catalog',
      },
      {
        name: 'channels2mqtt',
        description:
          'Bridges Channels DVR to Home Assistant via MQTT Discovery.',
        language: 'Python',
        url: 'https://github.com/zackwag/channels2mqtt',
      },
      {
        name: 'media2mqtt',
        description:
          'Publishes macOS media app playback state to Home Assistant via MQTT Discovery.',
        language: 'Python',
        url: 'https://github.com/zackwag/media2mqtt',
        featured: true,
      },
    ],
  },
  {
    title: 'Philadelphia',
    description: 'Tools for navigating life in Philadelphia.',
    projects: [
      {
        name: 'septa-api',
        description:
          'Python API client for SEPTA real-time data, alerts, and schedules.',
        language: 'Python',
        url: 'https://github.com/zackwag/septa-api',
      },
      {
        name: 'pgw-api',
        description:
          'Python API client for Philadelphia Gas Works (PGW).',
        language: 'Python',
        url: 'https://github.com/zackwag/pgw-api',
      },
      {
        name: 'opa-ai',
        description:
          'Property assessment appeal tool for Philadelphia homeowners — find lower-assessed comps and generate appeal PDFs.',
        language: 'JavaScript',
        url: 'https://github.com/zackwag/opa-ai',
        featured: true,
      },
      {
        name: 'phila-trashday',
        description:
          'Tells you when to put out trash and recycling in Philadelphia, with calendar feeds.',
        language: 'Go',
        url: 'https://github.com/zackwag/phila-trashday',
      },
    ],
  },
];
