import formulaApi from './sheetformula/api-formula-worker.js';
import indexabilityApi from './indexability-api-worker.js';

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname === '/api/formula') {
      return formulaApi.fetch(request, env, ctx);
    }

    if (url.pathname === '/api/indexability-check') {
      return indexabilityApi.fetch(request, env, ctx);
    }

    if (url.pathname === '/formcopy' || url.pathname.startsWith('/formcopy/')) {
      return Response.redirect(new URL('/', url.origin).toString(), 301);
    }

    // Keep the .html URL as the only canonical for this page.
    if (url.pathname === '/formflow/power-automate-approval-workflow-alternative-google-forms') {
      url.pathname = '/formflow/power-automate-approval-workflow-alternative-google-forms.html';
      return Response.redirect(url.toString(), 301);
    }

    return env.ASSETS.fetch(request);
  }
};
