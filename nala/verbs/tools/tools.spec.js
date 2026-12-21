module.exports = {
  FeatureName: 'Acrobat tools',
  features: [
    {
      tcid: '0',
      name: '@tools-jpg-to-pdf',
      path: '/tools/jpg-to-pdf',
      data: { type: 'image', hasVideo: true, hasReview: true },
      tags: '@acrobat-tools @jpg-to-pdf @live',
    },
    {
      tcid: '1',
      name: '@tools-paraphrase',
      path: '/tools/paraphrase',
      data: { type: 'writing', hasReview: true },
      tags: '@acrobat-tools @paraphrase @live',
    },
    {
      tcid: '2',
      name: '@tools-ai-rewriter',
      path: '/tools/ai-rewriter',
      data: { type: 'writing', hasReview: true },
      tags: '@acrobat-tools @ai-rewriter @live',
    },
    {
      tcid: '3',
      name: '@tools-ai-reworder',
      path: '/tools/ai-reworder',
      data: { type: 'writing', hasReview: true },
      tags: '@acrobat-tools @ai-reworder @live',
    },
    {
      tcid: '4',
      name: '@tools-ai-sentence-rewriter',
      path: '/tools/ai-sentence-rewriter',
      data: { type: 'writing', hasReview: true },
      tags: '@acrobat-tools @ai-sentence-rewriter @live',
    },
    {
      tcid: '5',
      name: '@tools-ai-paragraph-rewriter',
      path: '/tools/ai-paragraph-rewriter',
      data: { type: 'writing', hasReview: true },
      tags: '@acrobat-tools @ai-paragraph-rewriter @live',
    },
    {
      tcid: '6',
      name: '@tools-ai-writing-assistant',
      path: '/tools/ai-writing-assistant',
      data: { type: 'writing', hasReview: true },
      tags: '@acrobat-tools @ai-writing-assistant @live',
    },
  ],
};
