const offers = {
  standard: 'QgYu51CVY2wKyFEqMuvec4N1tc1OaCypeKJjT5n2-Fc',
  pro: 'vQmS1H18A6_kPd0tYBgKnp-TQIF0GbT6p8SH8rWcLMs',
  proTrial: '-lYm-YaTSZoUgv1gzqCgybgFotLqRsLwf8CgYdvdnsQ',
  studio: 'V3W0kzf4e6M2Ht1hP9ZAt3dQNmhuDFrmYmEPlE2SlG0',
  studioTrial: 'x0LkInr7lGkqK8dcTFS_Pc6oHauo_g7N_4yWT_gLn20',
  standardTeams: 'AW-jV275GNYtPao6Q7XWENqyv_Stkc1BbzF7ak2u1dk',
  proTeams: 'vV01ci-KLH6hYdRfUKMBFx009hdpxZcIRG1-BY_PutE',
  proTeamsTrial: '8Lr09qx_PHqAJUwvUNiof4FFFEKjsR1TTbvBUncV2b0',
  studioTeams: 'SfkorgyrBAsqBVpyKddQQEn6jR0ItBohpXc74sZcKHg',
  studioTeamsTrial: 'PVhDPYXq4fsy15OdlEE-XyIlvcxaPMxGs73pw39Cx-s',
  proStudents: 'ZZQMV2cU-SWQoDxuznonUFMRdxSyTr4J3fB77YBNakY',
  proStudentsTrial: 'WJLr3TF4T4qyJIGZTsDf9KPbTfxA7qAgStpaF2IgYao',
  creativeCloudStudents: 'Hnk2P6L5wYhnpZLFYTW5upuk2Y3AJXlso8VGWQ0l2TI',
  creativeCloudStudentsTrial: 'OQ1oCm1tZG35Gj7LCrkGeOOdUMfVlC7xx-7ml-CTWIE',
};

// Keep each locale's card and offer lists independent, even when OSIs currently match.
module.exports = {
  FeatureName: 'Merch cards',
  features: [
    {
      tcid: '0',
      name: '@merch-plans-us',
      path: '/acrobat/plans',
      tags: '@merch @regression',
      data: {
        currency: 'US$',
        country: 'us',
        locale: 'en-US',
        tabs: {
          'compare-plans-1': [
            { title: 'Acrobat Standard', priceOsi: offers.standard, offers: [offers.standard] },
            { title: 'Acrobat Pro', priceOsi: offers.pro, offers: [offers.proTrial, offers.pro] },
            { title: 'Acrobat Studio', priceOsi: offers.studioTrial, offers: [offers.studioTrial, offers.studio] },
          ],
          'compare-plans-2': [
            { title: 'Acrobat Standard for teams', priceOsi: offers.standardTeams, offers: [offers.standardTeams] },
            { title: 'Acrobat Pro for teams', priceOsi: offers.proTeams, offers: [offers.proTeamsTrial, offers.proTeams] },
            { title: 'Acrobat Studio for teams', priceOsi: offers.studioTeamsTrial, offers: [offers.studioTeamsTrial, offers.studioTeams] },
          ],
          'compare-plans-3': [
            { title: 'Acrobat Pro for students and teachers', priceOsi: offers.proStudents, offers: [offers.proStudentsTrial, offers.proStudents] },
            { title: 'Creative Cloud Pro for students and teachers', priceOsi: offers.creativeCloudStudents, offers: [offers.creativeCloudStudentsTrial, offers.creativeCloudStudents] },
          ],
        },
      },
    },
    {
      tcid: '1',
      name: '@merch-plans-uk',
      path: '/uk/acrobat/plans',
      tags: '@merch @regression',
      data: {
        currency: '£',
        country: 'gb',
        locale: 'en-GB',
        tabs: {
          'compare-plans-1': [
            { title: 'Acrobat Standard', priceOsi: offers.standard, offers: [offers.standard] },
            { title: 'Acrobat Pro', priceOsi: offers.pro, offers: [offers.proTrial, offers.pro] },
            { title: 'Acrobat Studio', priceOsi: offers.studioTrial, offers: [offers.studioTrial, offers.studio] },
          ],
          'compare-plans-2': [
            { title: 'Acrobat Standard for teams', priceOsi: offers.standardTeams, offers: [offers.standardTeams] },
            { title: 'Acrobat Pro for teams', priceOsi: offers.proTeams, offers: [offers.proTeamsTrial, offers.proTeams] },
            { title: 'Acrobat Studio for teams', priceOsi: offers.studioTeamsTrial, offers: [offers.studioTeamsTrial, offers.studioTeams] },
          ],
          'compare-plans-3': [
            { title: 'Acrobat Pro', priceOsi: offers.proStudents, offers: [offers.proStudentsTrial, offers.proStudents] },
            { title: 'Creative Cloud Pro for students and teachers', priceOsi: offers.creativeCloudStudents, offers: [offers.creativeCloudStudentsTrial, offers.creativeCloudStudents] },
          ],
        },
      },
    },
    {
      tcid: '2',
      name: '@merch-plans-fr',
      path: '/fr/acrobat/plans',
      tags: '@merch @regression',
      data: {
        currency: '€',
        country: 'fr',
        locale: 'fr-FR',
        tabs: {
          'compare-plans-1': [
            { title: 'Acrobat Standard', priceOsi: offers.standard, offers: [offers.standard] },
            { title: 'Acrobat Pro', priceOsi: offers.pro, offers: [offers.proTrial, offers.pro] },
            { title: 'Acrobat Studio', priceOsi: offers.studioTrial, offers: [offers.studioTrial, offers.studio] },
          ],
          'compare-plans-2': [
            { title: 'Acrobat Standard pour les équipes', priceOsi: offers.standardTeams, offers: [offers.standardTeams] },
            { title: 'Acrobat Pro pour les équipes', priceOsi: offers.proTeams, offers: [offers.proTeamsTrial, offers.proTeams] },
            { title: 'Acrobat Studio pour les équipes', priceOsi: offers.studioTeams, offers: [offers.studioTeamsTrial, offers.studioTeams] },
          ],
          'compare-plans-3': [
            { title: 'Acrobat Pro pour la communauté étudiante et le corps enseignant', priceOsi: offers.proStudents, offers: [offers.proStudentsTrial, offers.proStudents] },
            { title: 'Creative Cloud Pro pour la communauté étudiante et le corps enseignant', priceOsi: offers.creativeCloudStudents, offers: [offers.creativeCloudStudentsTrial, offers.creativeCloudStudents] },
          ],
        },
      },
    },
    {
      tcid: '3',
      name: '@merch-plans-de',
      path: '/de/acrobat/plans',
      tags: '@merch @regression',
      data: {
        currency: '€',
        country: 'de',
        locale: 'de-DE',
        tabs: {
          'compare-plans-1': [
            { title: 'Acrobat Standard', priceOsi: offers.standard, offers: [offers.standard] },
            { title: 'Acrobat Pro', priceOsi: offers.proTrial, offers: [offers.proTrial, offers.pro] },
            { title: 'Acrobat Studio', priceOsi: offers.studioTrial, offers: [offers.studioTrial, offers.studio] },
          ],
          'compare-plans-2': [
            { title: 'Acrobat Standard für Teams', priceOsi: offers.standardTeams, offers: [offers.standardTeams] },
            { title: 'Acrobat Pro für Teams', priceOsi: offers.proTeams, offers: [offers.proTeamsTrial, offers.proTeams] },
            { title: 'Acrobat Studio für Teams', priceOsi: offers.studioTeamsTrial, offers: [offers.studioTeamsTrial, offers.studioTeams] },
          ],
          'compare-plans-3': [
            { title: 'Acrobat Pro für Schule und Studium', priceOsi: offers.proStudents, offers: [offers.proStudentsTrial, offers.proStudents] },
            { title: 'Creative Cloud Pro für Schule and Studium', priceOsi: offers.creativeCloudStudents, offers: [offers.creativeCloudStudentsTrial, offers.creativeCloudStudents] },
          ],
        },
      },
    },
    {
      tcid: '4',
      name: '@merch-plans-jp',
      path: '/jp/acrobat/plans',
      tags: '@merch @regression',
      data: {
        currency: '円',
        country: 'jp',
        locale: 'ja-JP',
        tabs: {
          'compare-plans-1': [
            { title: 'Acrobat Standard', priceOsi: offers.standard, offers: [offers.standard] },
            { title: 'Acrobat Pro', priceOsi: offers.proTrial, offers: [offers.proTrial, offers.pro] },
            { title: 'Acrobat Studio', priceOsi: offers.studioTrial, offers: [offers.studioTrial, offers.studio] },
          ],
          'compare-plans-2': [
            { title: 'Acrobat Standardグループ版', priceOsi: offers.standardTeams, offers: [offers.standardTeams] },
            { title: 'Acrobat Proグループ版', priceOsi: offers.proTeams, offers: [offers.proTeamsTrial, offers.proTeams] },
            { title: 'Acrobat Studioグループ版', priceOsi: offers.studioTeamsTrial, offers: [offers.studioTeamsTrial, offers.studioTeams] },
          ],
          'compare-plans-3': [
            { title: '学生・教職員向けAcrobat Pro', priceOsi: offers.proStudents, offers: [offers.proStudentsTrial, offers.proStudents] },
            { title: '学生・教職員向けCreative Cloud Pro', priceOsi: offers.creativeCloudStudents, offers: [offers.creativeCloudStudentsTrial, offers.creativeCloudStudents] },
          ],
        },
      },
    },
  ],
};
