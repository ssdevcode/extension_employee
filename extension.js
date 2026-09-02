module.exports = {
  name: 'ExtensionEmployee',
  publisher: 'BCCC Developer Team SSewell',

  cards: [
    {
      type: 'ExtensionEmployeeCard',
      source: './src/cards/ExtensionEmployeeCard',
      title: 'ExtensionEmployee Card',
      displayCardType: 'ExtensionEmployee Card',
      description: 'This is an ExtensionEmployee card',

      pageRoute: {
        route: '/'
      },

      configuration: {
        server: [
          {
            key: 'ethosApiKey',
            label: 'Ethos API Key',
            type: 'password',
            required: true
          }
        ]
      }
    }
  ],

  page: {
    source: './src/page/router.jsx'
  }
};