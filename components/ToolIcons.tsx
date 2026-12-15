import type { ReactNode } from 'react';

/** Logos (simple-icons paths) and pixel icons for the Tools Control Panel, copied from the approved design. */
function Icon({ viewBox, crisp = false, children }: { viewBox: string; crisp?: boolean; children: ReactNode }) {
  return (
    <svg
      viewBox={viewBox}
      width={32}
      height={32}
      aria-hidden="true"
      focusable="false"
      style={{ display: 'block' }}
      shapeRendering={crisp ? 'crispEdges' : undefined}
    >
      {children}
    </svg>
  );
}

export type ToolGroup = { legend: string; items: { label: string; icon: ReactNode }[] };

export const TOOL_GROUPS: ToolGroup[] = [
  {
    legend: 'Languages',
    items: [
      {
        label: 'TypeScript',
        icon: (
          <Icon viewBox="0 0 24 24">
            <path fill="#3178c6" d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" />
          </Icon>
        ),
      },
      {
        label: 'JavaScript',
        icon: (
          <Icon viewBox="0 0 24 24">
            <path fill="#f7df1e" d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z" />
          </Icon>
        ),
      },
      {
        label: 'Python',
        icon: (
          <Icon viewBox="0 0 24 24">
            <path fill="#3776ab" d="M11.858 0c-.978.005-1.913.088-2.736.234C6.7.662 6.26 1.558 6.26 3.21v2.182h5.725v.727H4.111c-1.664 0-3.121 1-3.577 2.903-.526 2.181-.549 3.542 0 5.82.407 1.694 1.379 2.902 3.043 2.902h1.969v-2.616c0-1.89 1.635-3.557 3.576-3.557h5.72c1.591 0 2.862-1.31 2.862-2.91v-5.45c0-1.553-1.309-2.718-2.863-2.977A18 18 0 0 0 11.858 0M8.762 1.755c.591 0 1.074.491 1.074 1.095 0 .601-.483 1.087-1.074 1.087A1.08 1.08 0 0 1 7.688 2.85c0-.604.48-1.095 1.074-1.095m9.656 4.364v2.543c0 1.971-1.671 3.63-3.577 3.63H9.122c-1.566 0-2.862 1.34-2.862 2.91v5.452c0 1.551 1.349 2.464 2.862 2.91 1.813.532 3.55.628 5.72 0 1.44-.418 2.862-1.258 2.862-2.91V18.47h-5.719v-.727h8.582c1.664 0 2.284-1.16 2.862-2.903.598-1.793.573-3.518 0-5.819-.41-1.656-1.196-2.903-2.862-2.903zm-3.216 13.807a1.08 1.08 0 0 1 1.074 1.088c0 .604-.48 1.094-1.074 1.094-.592 0-1.075-.49-1.075-1.094 0-.601.483-1.088 1.075-1.088" />
          </Icon>
        ),
      },
      {
        label: 'Kotlin',
        icon: (
          <Icon viewBox="0 0 24 24">
            <path fill="#7f52ff" d="M24 24H0V0h24L12 12Z" />
          </Icon>
        ),
      },
      {
        label: 'Java',
        icon: (
          <Icon viewBox="0 0 24 24">
            <path fill="#000000" d="M11.915 0 11.7.215C9.515 2.4 7.47 6.39 6.046 10.483c-1.064 1.024-3.633 2.81-3.711 3.551-.093.87 1.746 2.611 1.55 3.235-.198.625-1.304 1.408-1.014 1.939.1.188.823.011 1.277-.491a13.389 13.389 0 0 0-.017 2.14c.076.906.27 1.668.643 2.232.372.563.956.911 1.667.911.397 0 .727-.114 1.024-.264.298-.149.571-.33.91-.5.68-.34 1.634-.666 3.53-.604 1.903.062 2.872.39 3.559.704.687.314 1.15.664 1.925.664.767 0 1.395-.336 1.807-.9.412-.563.631-1.33.72-2.24.06-.623.055-1.32 0-2.066.454.45 1.117.604 1.213.424.29-.53-.816-1.314-1.013-1.937-.198-.624 1.642-2.366 1.549-3.236-.08-.748-2.707-2.568-3.748-3.586C16.428 6.374 14.308 2.394 12.13.215zm.175 6.038a2.95 2.95 0 0 1 2.943 2.942 2.95 2.95 0 0 1-2.943 2.943A2.95 2.95 0 0 1 9.148 8.98a2.95 2.95 0 0 1 2.942-2.942zM8.685 7.983a3.515 3.515 0 0 0-.145.997c0 1.951 1.6 3.55 3.55 3.55 1.95 0 3.55-1.598 3.55-3.55 0-.329-.046-.648-.132-.951.334.095.64.208.915.336a42.699 42.699 0 0 1 2.042 5.829c.678 2.545 1.01 4.92.846 6.607-.082.844-.29 1.51-.606 1.94-.315.431-.713.651-1.315.651-.593 0-.932-.27-1.673-.61-.741-.338-1.825-.694-3.792-.758-1.974-.064-3.073.293-3.821.669-.375.188-.659.373-.911.5s-.466.2-.752.2c-.53 0-.876-.209-1.16-.64-.285-.43-.474-1.101-.545-1.948-.141-1.693.176-4.069.823-6.614a43.155 43.155 0 0 1 1.934-5.783c.348-.167.749-.31 1.192-.425zm-3.382 4.362a.216.216 0 0 1 .13.031c-.166.56-.323 1.116-.463 1.665a33.849 33.849 0 0 0-.547 2.555 3.9 3.9 0 0 0-.2-.39c-.58-1.012-.914-1.642-1.16-2.08.315-.24 1.679-1.755 2.24-1.781zm13.394.01c.562.027 1.926 1.543 2.24 1.783-.246.438-.58 1.068-1.16 2.08a4.428 4.428 0 0 0-.163.309 32.354 32.354 0 0 0-.562-2.49 40.579 40.579 0 0 0-.482-1.652.216.216 0 0 1 .127-.03z" />
          </Icon>
        ),
      },
      {
        label: 'Dart',
        icon: (
          <Icon viewBox="0 0 24 24">
            <path fill="#0175c2" d="M4.105 4.105S9.158 1.58 11.684.316a3.079 3.079 0 0 1 1.481-.315c.766.047 1.677.788 1.677.788L24 9.948v9.789h-4.263V24H9.789l-9-9C.303 14.5 0 13.795 0 13.105c0-.319.18-.818.316-1.105l3.789-7.895zm.679.679v11.787c.002.543.021 1.024.498 1.508L10.204 23h8.533v-4.263L4.784 4.784zm12.055-.678c-.899-.896-1.809-1.78-2.74-2.643-.302-.267-.567-.468-1.07-.462-.37.014-.87.195-.87.195L6.341 4.105l10.498.001z" />
          </Icon>
        ),
      },
    ],
  },
  {
    legend: 'Frameworks',
    items: [
      {
        label: 'Next.js',
        icon: (
          <Icon viewBox="0 0 24 24">
            <path fill="#000000" d="M18.665 21.978C16.758 23.255 14.465 24 12 24 5.377 24 0 18.623 0 12S5.377 0 12 0s12 5.377 12 12c0 3.583-1.574 6.801-4.067 9.001L9.219 7.2H7.2v9.596h1.615V9.251l9.85 12.727Zm-3.332-8.533 1.6 2.061V7.2h-1.6v6.245Z" />
          </Icon>
        ),
      },
      {
        label: 'Node.js',
        icon: (
          <Icon viewBox="0 0 24 24">
            <path fill="#5fa04e" d="M11.998,24c-0.321,0-0.641-0.084-0.922-0.247l-2.936-1.737c-0.438-0.245-0.224-0.332-0.08-0.383 c0.585-0.203,0.703-0.25,1.328-0.604c0.065-0.037,0.151-0.023,0.218,0.017l2.256,1.339c0.082,0.045,0.197,0.045,0.272,0l8.795-5.076 c0.082-0.047,0.134-0.141,0.134-0.238V6.921c0-0.099-0.053-0.192-0.137-0.242l-8.791-5.072c-0.081-0.047-0.189-0.047-0.271,0 L3.075,6.68C2.99,6.729,2.936,6.825,2.936,6.921v10.15c0,0.097,0.054,0.189,0.139,0.235l2.409,1.392 c1.307,0.654,2.108-0.116,2.108-0.89V7.787c0-0.142,0.114-0.253,0.256-0.253h1.115c0.139,0,0.255,0.112,0.255,0.253v10.021 c0,1.745-0.95,2.745-2.604,2.745c-0.508,0-0.909,0-2.026-0.551L2.28,18.675c-0.57-0.329-0.922-0.945-0.922-1.604V6.921 c0-0.659,0.353-1.275,0.922-1.603l8.795-5.082c0.557-0.315,1.296-0.315,1.848,0l8.794,5.082c0.57,0.329,0.924,0.944,0.924,1.603 v10.15c0,0.659-0.354,1.273-0.924,1.604l-8.794,5.078C12.643,23.916,12.324,24,11.998,24z M19.099,13.993 c0-1.9-1.284-2.406-3.987-2.763c-2.731-0.361-3.009-0.548-3.009-1.187c0-0.528,0.235-1.233,2.258-1.233 c1.807,0,2.473,0.389,2.747,1.607c0.024,0.115,0.129,0.199,0.247,0.199h1.141c0.071,0,0.138-0.031,0.186-0.081 c0.048-0.054,0.074-0.123,0.067-0.196c-0.177-2.098-1.571-3.076-4.388-3.076c-2.508,0-4.004,1.058-4.004,2.833 c0,1.925,1.488,2.457,3.895,2.695c2.88,0.282,3.103,0.703,3.103,1.269c0,0.983-0.789,1.402-2.642,1.402 c-2.327,0-2.839-0.584-3.011-1.742c-0.02-0.124-0.126-0.215-0.253-0.215h-1.137c-0.141,0-0.254,0.112-0.254,0.253 c0,1.482,0.806,3.248,4.655,3.248C17.501,17.007,19.099,15.91,19.099,13.993z" />
          </Icon>
        ),
      },
      {
        label: 'XState',
        icon: (
          <Icon viewBox="0 0 24 24">
            <path fill="#2c3e50" d="M15.891 0h6.023l-6.085 10.563c-1.853-3.305-1.822-7.32.062-10.563zm6.055 23.999L8.078.001H2.055l6.919 12.015L2.055 24h6.023L12 17.236 15.892 24z" />
          </Icon>
        ),
      },
      {
        label: 'Flutter',
        icon: (
          <Icon viewBox="0 0 24 24">
            <path fill="#02569b" d="M14.314 0L2.3 12 6 15.7 21.684.013h-7.357zm.014 11.072L7.857 17.53l6.47 6.47H21.7l-6.46-6.468 6.46-6.46h-7.37z" />
          </Icon>
        ),
      },
    ],
  },
  {
    legend: 'Data & infrastructure',
    items: [
      {
        label: 'Supabase (Postgres)',
        icon: (
          <Icon viewBox="0 0 24 24">
            <path fill="#2fa06d" d="M11.9 1.036c-.015-.986-1.26-1.41-1.874-.637L.764 12.05C-.33 13.427.65 15.455 2.409 15.455h9.579l.113 7.51c.014.985 1.259 1.408 1.873.636l9.262-11.653c1.093-1.375.113-3.403-1.645-3.403h-9.642z" />
          </Icon>
        ),
      },
      {
        label: 'AWS S3',
        icon: (
          <Icon viewBox="0 0 16 16" crisp>
            <rect x="2" y="2" width="12" height="1" fill="#1a1a1a" /><rect x="1" y="3" width="1" height="1" fill="#1a1a1a" /><rect x="14" y="3" width="1" height="1" fill="#1a1a1a" /><rect x="1" y="4" width="14" height="1" fill="#1a1a1a" /><rect x="1" y="5" width="1" height="1" fill="#1a1a1a" /><rect x="2" y="5" width="12" height="1" fill="#3a6fc4" /><rect x="14" y="5" width="1" height="1" fill="#1a1a1a" /><rect x="1" y="6" width="1" height="1" fill="#1a1a1a" /><rect x="2" y="6" width="12" height="1" fill="#3a6fc4" /><rect x="14" y="6" width="1" height="1" fill="#1a1a1a" /><rect x="1" y="7" width="1" height="1" fill="#1a1a1a" /><rect x="2" y="7" width="12" height="1" fill="#ffe14d" /><rect x="14" y="7" width="1" height="1" fill="#1a1a1a" /><rect x="2" y="8" width="1" height="1" fill="#1a1a1a" /><rect x="3" y="8" width="10" height="1" fill="#3a6fc4" /><rect x="13" y="8" width="1" height="1" fill="#1a1a1a" /><rect x="2" y="9" width="1" height="1" fill="#1a1a1a" /><rect x="3" y="9" width="10" height="1" fill="#3a6fc4" /><rect x="13" y="9" width="1" height="1" fill="#1a1a1a" /><rect x="2" y="10" width="1" height="1" fill="#1a1a1a" /><rect x="3" y="10" width="10" height="1" fill="#3a6fc4" /><rect x="13" y="10" width="1" height="1" fill="#1a1a1a" /><rect x="3" y="11" width="1" height="1" fill="#1a1a1a" /><rect x="4" y="11" width="8" height="1" fill="#3a6fc4" /><rect x="12" y="11" width="1" height="1" fill="#1a1a1a" /><rect x="3" y="12" width="1" height="1" fill="#1a1a1a" /><rect x="4" y="12" width="8" height="1" fill="#3a6fc4" /><rect x="12" y="12" width="1" height="1" fill="#1a1a1a" /><rect x="3" y="13" width="10" height="1" fill="#1a1a1a" />
          </Icon>
        ),
      },
      {
        label: 'Vercel',
        icon: (
          <Icon viewBox="0 0 24 24">
            <path fill="#000000" d="m12 1.608 12 20.784H0Z" />
          </Icon>
        ),
      },
      {
        label: 'Railway',
        icon: (
          <Icon viewBox="0 0 24 24">
            <path fill="#0b0d0e" d="M.113 10.27A13.026 13.026 0 000 11.48h18.23c-.064-.125-.15-.237-.235-.347-3.117-4.027-4.793-3.677-7.19-3.78-.8-.034-1.34-.048-4.524-.048-1.704 0-3.555.005-5.358.01-.234.63-.459 1.24-.567 1.737h9.342v1.216H.113v.002zm18.26 2.426H.009c.02.326.05.645.094.961h16.955c.754 0 1.179-.429 1.315-.96zm-17.318 4.28s2.81 6.902 10.93 7.024c4.855 0 9.027-2.883 10.92-7.024H1.056zM11.988 0C7.5 0 3.593 2.466 1.531 6.108l4.75-.005v-.002c3.71 0 3.849.016 4.573.047l.448.016c1.563.052 3.485.22 4.996 1.364.82.621 2.007 1.99 2.712 2.965.654.902.842 1.94.396 2.934-.408.914-1.289 1.458-2.353 1.458H.391s.099.42.249.886h22.748A12.026 12.026 0 0024 12.005C24 5.377 18.621 0 11.988 0z" />
          </Icon>
        ),
      },
      {
        label: 'CI/CD with staged releases and rollback',
        icon: (
          <Icon viewBox="0 0 16 16" crisp>
            <rect x="10" y="1" width="1" height="1" fill="#0b2a7a" /><rect x="10" y="2" width="2" height="1" fill="#0b2a7a" /><rect x="2" y="3" width="11" height="1" fill="#0b2a7a" /><rect x="2" y="4" width="11" height="1" fill="#0b2a7a" /><rect x="2" y="5" width="2" height="1" fill="#0b2a7a" /><rect x="10" y="5" width="2" height="1" fill="#0b2a7a" /><rect x="2" y="6" width="2" height="1" fill="#0b2a7a" /><rect x="10" y="6" width="1" height="1" fill="#0b2a7a" /><rect x="2" y="7" width="2" height="1" fill="#0b2a7a" /><rect x="12" y="8" width="2" height="1" fill="#3a6fc4" /><rect x="5" y="9" width="1" height="1" fill="#3a6fc4" /><rect x="12" y="9" width="2" height="1" fill="#3a6fc4" /><rect x="4" y="10" width="2" height="1" fill="#3a6fc4" /><rect x="12" y="10" width="2" height="1" fill="#3a6fc4" /><rect x="3" y="11" width="11" height="1" fill="#3a6fc4" /><rect x="3" y="12" width="11" height="1" fill="#3a6fc4" /><rect x="4" y="13" width="2" height="1" fill="#3a6fc4" /><rect x="5" y="14" width="1" height="1" fill="#3a6fc4" />
          </Icon>
        ),
      },
    ],
  },
  {
    legend: 'Integrations',
    items: [
      {
        label: 'Twilio',
        icon: (
          <Icon viewBox="0 0 16 16" crisp>
            <rect x="4" y="2" width="8" height="1" fill="#0b2a7a" /><rect x="2" y="3" width="12" height="1" fill="#0b2a7a" /><rect x="1" y="4" width="14" height="1" fill="#0b2a7a" /><rect x="1" y="5" width="3" height="1" fill="#0b2a7a" /><rect x="6" y="5" width="4" height="1" fill="#0b2a7a" /><rect x="12" y="5" width="3" height="1" fill="#0b2a7a" /><rect x="1" y="6" width="3" height="1" fill="#0b2a7a" /><rect x="6" y="6" width="4" height="1" fill="#0b2a7a" /><rect x="12" y="6" width="3" height="1" fill="#0b2a7a" /><rect x="1" y="7" width="14" height="1" fill="#0b2a7a" /><rect x="1" y="8" width="14" height="1" fill="#0b2a7a" /><rect x="1" y="9" width="3" height="1" fill="#0b2a7a" /><rect x="6" y="9" width="4" height="1" fill="#0b2a7a" /><rect x="12" y="9" width="3" height="1" fill="#0b2a7a" /><rect x="1" y="10" width="3" height="1" fill="#0b2a7a" /><rect x="6" y="10" width="4" height="1" fill="#0b2a7a" /><rect x="12" y="10" width="3" height="1" fill="#0b2a7a" /><rect x="1" y="11" width="14" height="1" fill="#0b2a7a" /><rect x="2" y="12" width="12" height="1" fill="#0b2a7a" /><rect x="4" y="13" width="8" height="1" fill="#0b2a7a" />
          </Icon>
        ),
      },
      {
        label: 'Meta WhatsApp Business',
        icon: (
          <Icon viewBox="0 0 24 24">
            <path fill="#1ca34e" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
          </Icon>
        ),
      },
      {
        label: 'OpenAI',
        icon: (
          <Icon viewBox="0 0 16 16" crisp>
            <rect x="4" y="1" width="8" height="1" fill="#1a1a1a" /><rect x="2" y="2" width="12" height="1" fill="#1a1a1a" /><rect x="1" y="3" width="4" height="1" fill="#1a1a1a" /><rect x="11" y="3" width="4" height="1" fill="#1a1a1a" /><rect x="1" y="4" width="3" height="1" fill="#1a1a1a" /><rect x="12" y="4" width="3" height="1" fill="#1a1a1a" /><rect x="0" y="5" width="4" height="1" fill="#1a1a1a" /><rect x="12" y="5" width="4" height="1" fill="#1a1a1a" /><rect x="0" y="6" width="3" height="1" fill="#1a1a1a" /><rect x="7" y="6" width="2" height="1" fill="#1a1a1a" /><rect x="13" y="6" width="3" height="1" fill="#1a1a1a" /><rect x="0" y="7" width="3" height="1" fill="#1a1a1a" /><rect x="6" y="7" width="4" height="1" fill="#1a1a1a" /><rect x="13" y="7" width="3" height="1" fill="#1a1a1a" /><rect x="0" y="8" width="3" height="1" fill="#1a1a1a" /><rect x="6" y="8" width="4" height="1" fill="#1a1a1a" /><rect x="13" y="8" width="3" height="1" fill="#1a1a1a" /><rect x="0" y="9" width="3" height="1" fill="#1a1a1a" /><rect x="7" y="9" width="2" height="1" fill="#1a1a1a" /><rect x="13" y="9" width="3" height="1" fill="#1a1a1a" /><rect x="0" y="10" width="4" height="1" fill="#1a1a1a" /><rect x="12" y="10" width="4" height="1" fill="#1a1a1a" /><rect x="1" y="11" width="3" height="1" fill="#1a1a1a" /><rect x="12" y="11" width="3" height="1" fill="#1a1a1a" /><rect x="1" y="12" width="4" height="1" fill="#1a1a1a" /><rect x="11" y="12" width="4" height="1" fill="#1a1a1a" /><rect x="2" y="13" width="12" height="1" fill="#1a1a1a" /><rect x="4" y="14" width="8" height="1" fill="#1a1a1a" />
          </Icon>
        ),
      },
      {
        label: 'Mindee OCR',
        icon: (
          <Icon viewBox="0 0 16 16" crisp>
            <rect x="0" y="1" width="4" height="1" fill="#2f7f7d" /><rect x="12" y="1" width="4" height="1" fill="#2f7f7d" /><rect x="0" y="2" width="1" height="1" fill="#2f7f7d" /><rect x="15" y="2" width="1" height="1" fill="#2f7f7d" /><rect x="0" y="3" width="1" height="1" fill="#2f7f7d" /><rect x="4" y="3" width="8" height="1" fill="#0b2a7a" /><rect x="15" y="3" width="1" height="1" fill="#2f7f7d" /><rect x="0" y="4" width="1" height="1" fill="#2f7f7d" /><rect x="15" y="4" width="1" height="1" fill="#2f7f7d" /><rect x="0" y="5" width="1" height="1" fill="#2f7f7d" /><rect x="4" y="5" width="6" height="1" fill="#0b2a7a" /><rect x="15" y="5" width="1" height="1" fill="#2f7f7d" /><rect x="0" y="6" width="1" height="1" fill="#2f7f7d" /><rect x="15" y="6" width="1" height="1" fill="#2f7f7d" /><rect x="0" y="7" width="1" height="1" fill="#2f7f7d" /><rect x="1" y="7" width="14" height="1" fill="#ffe14d" /><rect x="15" y="7" width="1" height="1" fill="#2f7f7d" /><rect x="0" y="8" width="1" height="1" fill="#2f7f7d" /><rect x="15" y="8" width="1" height="1" fill="#2f7f7d" /><rect x="0" y="9" width="1" height="1" fill="#2f7f7d" /><rect x="4" y="9" width="8" height="1" fill="#0b2a7a" /><rect x="15" y="9" width="1" height="1" fill="#2f7f7d" /><rect x="0" y="10" width="1" height="1" fill="#2f7f7d" /><rect x="15" y="10" width="1" height="1" fill="#2f7f7d" /><rect x="0" y="11" width="1" height="1" fill="#2f7f7d" /><rect x="4" y="11" width="4" height="1" fill="#0b2a7a" /><rect x="15" y="11" width="1" height="1" fill="#2f7f7d" /><rect x="0" y="12" width="1" height="1" fill="#2f7f7d" /><rect x="15" y="12" width="1" height="1" fill="#2f7f7d" /><rect x="0" y="13" width="4" height="1" fill="#2f7f7d" /><rect x="12" y="13" width="4" height="1" fill="#2f7f7d" />
          </Icon>
        ),
      },
      {
        label: 'Stripe',
        icon: (
          <Icon viewBox="0 0 24 24">
            <path fill="#635bff" d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .98-.84 1.545-2.354 1.545-1.875 0-4.965-.921-6.99-2.109l-.9 5.555C5.175 22.99 8.385 24 11.714 24c2.641 0 4.843-.624 6.328-1.813 1.664-1.305 2.525-3.236 2.525-5.732 0-4.128-2.524-5.851-6.594-7.305h.003z" />
          </Icon>
        ),
      },
    ],
  },
  {
    legend: 'API design',
    items: [
      {
        label: 'REST',
        icon: (
          <Icon viewBox="0 0 16 16" crisp>
            <rect x="1" y="1" width="9" height="1" fill="#1a1a1a" /><rect x="1" y="2" width="1" height="1" fill="#1a1a1a" /><rect x="9" y="2" width="1" height="1" fill="#1a1a1a" /><rect x="1" y="3" width="1" height="1" fill="#1a1a1a" /><rect x="3" y="3" width="4" height="1" fill="#808080" /><rect x="9" y="3" width="1" height="1" fill="#1a1a1a" /><rect x="12" y="3" width="1" height="1" fill="#0b2a7a" /><rect x="1" y="4" width="1" height="1" fill="#1a1a1a" /><rect x="9" y="4" width="1" height="1" fill="#1a1a1a" /><rect x="12" y="4" width="2" height="1" fill="#0b2a7a" /><rect x="1" y="5" width="1" height="1" fill="#1a1a1a" /><rect x="3" y="5" width="4" height="1" fill="#808080" /><rect x="9" y="5" width="1" height="1" fill="#1a1a1a" /><rect x="10" y="5" width="6" height="1" fill="#0b2a7a" /><rect x="1" y="6" width="1" height="1" fill="#1a1a1a" /><rect x="9" y="6" width="1" height="1" fill="#1a1a1a" /><rect x="10" y="6" width="6" height="1" fill="#0b2a7a" /><rect x="1" y="7" width="1" height="1" fill="#1a1a1a" /><rect x="3" y="7" width="4" height="1" fill="#808080" /><rect x="9" y="7" width="1" height="1" fill="#1a1a1a" /><rect x="12" y="7" width="2" height="1" fill="#0b2a7a" /><rect x="1" y="8" width="1" height="1" fill="#1a1a1a" /><rect x="9" y="8" width="1" height="1" fill="#1a1a1a" /><rect x="12" y="8" width="1" height="1" fill="#0b2a7a" /><rect x="1" y="9" width="1" height="1" fill="#1a1a1a" /><rect x="3" y="9" width="4" height="1" fill="#808080" /><rect x="9" y="9" width="1" height="1" fill="#1a1a1a" /><rect x="12" y="9" width="1" height="1" fill="#2f7f7d" /><rect x="1" y="10" width="1" height="1" fill="#1a1a1a" /><rect x="9" y="10" width="1" height="1" fill="#1a1a1a" /><rect x="11" y="10" width="4" height="1" fill="#2f7f7d" /><rect x="1" y="11" width="1" height="1" fill="#1a1a1a" /><rect x="3" y="11" width="4" height="1" fill="#808080" /><rect x="9" y="11" width="1" height="1" fill="#1a1a1a" /><rect x="11" y="11" width="4" height="1" fill="#2f7f7d" /><rect x="1" y="12" width="1" height="1" fill="#1a1a1a" /><rect x="9" y="12" width="1" height="1" fill="#1a1a1a" /><rect x="12" y="12" width="1" height="1" fill="#2f7f7d" /><rect x="1" y="13" width="1" height="1" fill="#1a1a1a" /><rect x="9" y="13" width="1" height="1" fill="#1a1a1a" /><rect x="1" y="14" width="9" height="1" fill="#1a1a1a" />
          </Icon>
        ),
      },
      {
        label: 'idempotency',
        icon: (
          <Icon viewBox="0 0 16 16" crisp>
            <rect x="4" y="1" width="10" height="1" fill="#1a1a1a" /><rect x="4" y="2" width="1" height="1" fill="#1a1a1a" /><rect x="13" y="2" width="1" height="1" fill="#1a1a1a" /><rect x="4" y="3" width="1" height="1" fill="#1a1a1a" /><rect x="6" y="3" width="6" height="1" fill="#808080" /><rect x="13" y="3" width="1" height="1" fill="#1a1a1a" /><rect x="1" y="4" width="11" height="1" fill="#1a1a1a" /><rect x="13" y="4" width="1" height="1" fill="#1a1a1a" /><rect x="1" y="5" width="1" height="1" fill="#1a1a1a" /><rect x="11" y="5" width="1" height="1" fill="#1a1a1a" /><rect x="13" y="5" width="1" height="1" fill="#1a1a1a" /><rect x="1" y="6" width="1" height="1" fill="#1a1a1a" /><rect x="3" y="6" width="6" height="1" fill="#808080" /><rect x="11" y="6" width="1" height="1" fill="#1a1a1a" /><rect x="13" y="6" width="1" height="1" fill="#1a1a1a" /><rect x="1" y="7" width="1" height="1" fill="#1a1a1a" /><rect x="11" y="7" width="1" height="1" fill="#1a1a1a" /><rect x="13" y="7" width="1" height="1" fill="#1a1a1a" /><rect x="1" y="8" width="1" height="1" fill="#1a1a1a" /><rect x="4" y="8" width="5" height="1" fill="#0b2a7a" /><rect x="11" y="8" width="1" height="1" fill="#1a1a1a" /><rect x="13" y="8" width="1" height="1" fill="#1a1a1a" /><rect x="1" y="9" width="1" height="1" fill="#1a1a1a" /><rect x="11" y="9" width="1" height="1" fill="#1a1a1a" /><rect x="13" y="9" width="1" height="1" fill="#1a1a1a" /><rect x="1" y="10" width="1" height="1" fill="#1a1a1a" /><rect x="4" y="10" width="5" height="1" fill="#0b2a7a" /><rect x="11" y="10" width="3" height="1" fill="#1a1a1a" /><rect x="1" y="11" width="1" height="1" fill="#1a1a1a" /><rect x="11" y="11" width="1" height="1" fill="#1a1a1a" /><rect x="1" y="12" width="1" height="1" fill="#1a1a1a" /><rect x="11" y="12" width="1" height="1" fill="#1a1a1a" /><rect x="1" y="13" width="1" height="1" fill="#1a1a1a" /><rect x="3" y="13" width="4" height="1" fill="#808080" /><rect x="11" y="13" width="1" height="1" fill="#1a1a1a" /><rect x="1" y="14" width="11" height="1" fill="#1a1a1a" />
          </Icon>
        ),
      },
      {
        label: 'rate limiting',
        icon: (
          <Icon viewBox="0 0 16 16" crisp>
            <rect x="4" y="1" width="8" height="1" fill="#1a1a1a" /><rect x="2" y="2" width="2" height="1" fill="#1a1a1a" /><rect x="12" y="2" width="2" height="1" fill="#1a1a1a" /><rect x="1" y="3" width="1" height="1" fill="#1a1a1a" /><rect x="14" y="3" width="1" height="1" fill="#1a1a1a" /><rect x="1" y="4" width="1" height="1" fill="#1a1a1a" /><rect x="4" y="4" width="1" height="1" fill="#2f7f7d" /><rect x="11" y="4" width="1" height="1" fill="#ffe14d" /><rect x="14" y="4" width="1" height="1" fill="#1a1a1a" /><rect x="0" y="5" width="1" height="1" fill="#1a1a1a" /><rect x="15" y="5" width="1" height="1" fill="#1a1a1a" /><rect x="0" y="6" width="1" height="1" fill="#1a1a1a" /><rect x="10" y="6" width="1" height="1" fill="#0b2a7a" /><rect x="15" y="6" width="1" height="1" fill="#1a1a1a" /><rect x="0" y="7" width="1" height="1" fill="#1a1a1a" /><rect x="9" y="7" width="2" height="1" fill="#0b2a7a" /><rect x="15" y="7" width="1" height="1" fill="#1a1a1a" /><rect x="0" y="8" width="1" height="1" fill="#1a1a1a" /><rect x="8" y="8" width="2" height="1" fill="#0b2a7a" /><rect x="15" y="8" width="1" height="1" fill="#1a1a1a" /><rect x="0" y="9" width="1" height="1" fill="#1a1a1a" /><rect x="7" y="9" width="3" height="1" fill="#0b2a7a" /><rect x="15" y="9" width="1" height="1" fill="#1a1a1a" /><rect x="0" y="10" width="1" height="1" fill="#1a1a1a" /><rect x="7" y="10" width="3" height="1" fill="#0b2a7a" /><rect x="15" y="10" width="1" height="1" fill="#1a1a1a" /><rect x="1" y="11" width="1" height="1" fill="#1a1a1a" /><rect x="14" y="11" width="1" height="1" fill="#1a1a1a" /><rect x="1" y="12" width="14" height="1" fill="#1a1a1a" /><rect x="2" y="13" width="2" height="1" fill="#1a1a1a" /><rect x="12" y="13" width="2" height="1" fill="#1a1a1a" />
          </Icon>
        ),
      },
      {
        label: 'API key scoping',
        icon: (
          <Icon viewBox="0 0 16 16" crisp>
            <rect x="2" y="3" width="5" height="1" fill="#1a1a1a" /><rect x="1" y="4" width="1" height="1" fill="#1a1a1a" /><rect x="2" y="4" width="5" height="1" fill="#ffe14d" /><rect x="7" y="4" width="1" height="1" fill="#1a1a1a" /><rect x="0" y="5" width="1" height="1" fill="#1a1a1a" /><rect x="1" y="5" width="2" height="1" fill="#ffe14d" /><rect x="6" y="5" width="2" height="1" fill="#ffe14d" /><rect x="8" y="5" width="8" height="1" fill="#1a1a1a" /><rect x="0" y="6" width="1" height="1" fill="#1a1a1a" /><rect x="1" y="6" width="2" height="1" fill="#ffe14d" /><rect x="6" y="6" width="9" height="1" fill="#ffe14d" /><rect x="15" y="6" width="1" height="1" fill="#1a1a1a" /><rect x="0" y="7" width="1" height="1" fill="#1a1a1a" /><rect x="1" y="7" width="2" height="1" fill="#ffe14d" /><rect x="6" y="7" width="2" height="1" fill="#ffe14d" /><rect x="8" y="7" width="3" height="1" fill="#1a1a1a" /><rect x="11" y="7" width="2" height="1" fill="#ffe14d" /><rect x="13" y="7" width="1" height="1" fill="#1a1a1a" /><rect x="14" y="7" width="1" height="1" fill="#ffe14d" /><rect x="15" y="7" width="1" height="1" fill="#1a1a1a" /><rect x="1" y="8" width="1" height="1" fill="#1a1a1a" /><rect x="2" y="8" width="5" height="1" fill="#ffe14d" /><rect x="7" y="8" width="1" height="1" fill="#1a1a1a" /><rect x="10" y="8" width="1" height="1" fill="#1a1a1a" /><rect x="11" y="8" width="2" height="1" fill="#ffe14d" /><rect x="13" y="8" width="1" height="1" fill="#1a1a1a" /><rect x="14" y="8" width="1" height="1" fill="#ffe14d" /><rect x="15" y="8" width="1" height="1" fill="#1a1a1a" /><rect x="2" y="9" width="5" height="1" fill="#1a1a1a" /><rect x="10" y="9" width="6" height="1" fill="#1a1a1a" />
          </Icon>
        ),
      },
      {
        label: 'contract testing',
        icon: (
          <Icon viewBox="0 0 16 16" crisp>
            <rect x="1" y="1" width="9" height="1" fill="#1a1a1a" /><rect x="1" y="2" width="1" height="1" fill="#1a1a1a" /><rect x="9" y="2" width="1" height="1" fill="#1a1a1a" /><rect x="1" y="3" width="1" height="1" fill="#1a1a1a" /><rect x="3" y="3" width="6" height="1" fill="#808080" /><rect x="9" y="3" width="1" height="1" fill="#1a1a1a" /><rect x="1" y="4" width="1" height="1" fill="#1a1a1a" /><rect x="9" y="4" width="1" height="1" fill="#1a1a1a" /><rect x="1" y="5" width="1" height="1" fill="#1a1a1a" /><rect x="3" y="5" width="4" height="1" fill="#808080" /><rect x="9" y="5" width="1" height="1" fill="#1a1a1a" /><rect x="1" y="6" width="1" height="1" fill="#1a1a1a" /><rect x="9" y="6" width="1" height="1" fill="#1a1a1a" /><rect x="14" y="6" width="2" height="1" fill="#2f7f7d" /><rect x="1" y="7" width="1" height="1" fill="#1a1a1a" /><rect x="3" y="7" width="6" height="1" fill="#808080" /><rect x="9" y="7" width="1" height="1" fill="#1a1a1a" /><rect x="13" y="7" width="2" height="1" fill="#2f7f7d" /><rect x="1" y="8" width="1" height="1" fill="#1a1a1a" /><rect x="9" y="8" width="1" height="1" fill="#1a1a1a" /><rect x="12" y="8" width="2" height="1" fill="#2f7f7d" /><rect x="1" y="9" width="1" height="1" fill="#1a1a1a" /><rect x="5" y="9" width="2" height="1" fill="#2f7f7d" /><rect x="9" y="9" width="1" height="1" fill="#1a1a1a" /><rect x="11" y="9" width="2" height="1" fill="#2f7f7d" /><rect x="1" y="10" width="1" height="1" fill="#1a1a1a" /><rect x="6" y="10" width="2" height="1" fill="#2f7f7d" /><rect x="9" y="10" width="1" height="1" fill="#1a1a1a" /><rect x="10" y="10" width="2" height="1" fill="#2f7f7d" /><rect x="1" y="11" width="1" height="1" fill="#1a1a1a" /><rect x="7" y="11" width="4" height="1" fill="#2f7f7d" /><rect x="1" y="12" width="1" height="1" fill="#1a1a1a" /><rect x="8" y="12" width="2" height="1" fill="#2f7f7d" /><rect x="1" y="13" width="1" height="1" fill="#1a1a1a" /><rect x="9" y="13" width="1" height="1" fill="#1a1a1a" /><rect x="1" y="14" width="1" height="1" fill="#1a1a1a" /><rect x="9" y="14" width="1" height="1" fill="#1a1a1a" /><rect x="1" y="15" width="9" height="1" fill="#1a1a1a" />
          </Icon>
        ),
      },
      {
        label: 'generated API docs',
        icon: (
          <Icon viewBox="0 0 16 16" crisp>
            <rect x="1" y="2" width="14" height="1" fill="#1a1a1a" /><rect x="1" y="3" width="1" height="1" fill="#1a1a1a" /><rect x="7" y="3" width="2" height="1" fill="#1a1a1a" /><rect x="14" y="3" width="1" height="1" fill="#1a1a1a" /><rect x="1" y="4" width="1" height="1" fill="#1a1a1a" /><rect x="3" y="4" width="3" height="1" fill="#2f7f7d" /><rect x="7" y="4" width="2" height="1" fill="#1a1a1a" /><rect x="10" y="4" width="3" height="1" fill="#3a6fc4" /><rect x="14" y="4" width="1" height="1" fill="#1a1a1a" /><rect x="1" y="5" width="1" height="1" fill="#1a1a1a" /><rect x="7" y="5" width="2" height="1" fill="#1a1a1a" /><rect x="14" y="5" width="1" height="1" fill="#1a1a1a" /><rect x="1" y="6" width="1" height="1" fill="#1a1a1a" /><rect x="3" y="6" width="3" height="1" fill="#3a6fc4" /><rect x="7" y="6" width="2" height="1" fill="#1a1a1a" /><rect x="10" y="6" width="3" height="1" fill="#3a6fc4" /><rect x="14" y="6" width="1" height="1" fill="#1a1a1a" /><rect x="1" y="7" width="1" height="1" fill="#1a1a1a" /><rect x="7" y="7" width="2" height="1" fill="#1a1a1a" /><rect x="14" y="7" width="1" height="1" fill="#1a1a1a" /><rect x="1" y="8" width="1" height="1" fill="#1a1a1a" /><rect x="3" y="8" width="3" height="1" fill="#3a6fc4" /><rect x="7" y="8" width="2" height="1" fill="#1a1a1a" /><rect x="10" y="8" width="3" height="1" fill="#3a6fc4" /><rect x="14" y="8" width="1" height="1" fill="#1a1a1a" /><rect x="1" y="9" width="1" height="1" fill="#1a1a1a" /><rect x="7" y="9" width="2" height="1" fill="#1a1a1a" /><rect x="14" y="9" width="1" height="1" fill="#1a1a1a" /><rect x="1" y="10" width="1" height="1" fill="#1a1a1a" /><rect x="3" y="10" width="3" height="1" fill="#3a6fc4" /><rect x="7" y="10" width="2" height="1" fill="#1a1a1a" /><rect x="10" y="10" width="3" height="1" fill="#3a6fc4" /><rect x="14" y="10" width="1" height="1" fill="#1a1a1a" /><rect x="1" y="11" width="1" height="1" fill="#1a1a1a" /><rect x="7" y="11" width="2" height="1" fill="#1a1a1a" /><rect x="14" y="11" width="1" height="1" fill="#1a1a1a" /><rect x="1" y="12" width="1" height="1" fill="#1a1a1a" /><rect x="7" y="12" width="2" height="1" fill="#1a1a1a" /><rect x="14" y="12" width="1" height="1" fill="#1a1a1a" /><rect x="1" y="13" width="14" height="1" fill="#1a1a1a" />
          </Icon>
        ),
      },
    ],
  },
];
