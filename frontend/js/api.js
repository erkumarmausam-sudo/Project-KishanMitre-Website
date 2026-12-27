/**
 * Fetch API client communicating with the Express backend.
 */
window.KishanMitreAPI = (function () {
  const BASE = '/api';

  async function request(path, options = {}) {
    const config = {
      headers: { 'Content-Type': 'application/json' },
      ...options
    };

    const response = await fetch(`${BASE}${path}`, config);
    let payload = null;
    try {
      payload = await response.json();
    } catch (e) {
      payload = null;
    }

    if (!response.ok || (payload && payload.success === false)) {
      const msg = (payload && payload.error) || `Request failed (${response.status})`;
      throw new Error(msg);
    }

    return payload;
  }

  function qs(params = {}) {
    const sp = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && String(v).trim() !== '') {
        sp.set(k, String(v));
      }
    });
    const out = sp.toString();
    return out ? `?${out}` : '';
  }

  return {
    getHealth: () => request('/health'),
    getCrops: () => request('/crops'),
    getCropHistory: (cropId, params) => request(`/crops/${encodeURIComponent(cropId)}/history${qs(params)}`),
    getForecast: (cropId, params) => request(`/forecast/${encodeURIComponent(cropId)}${qs(params)}`),
    getMandis: (params) => request(`/mandis${qs(params)}`),
    compareMandis: (params) => request(`/mandis/compare${qs(params)}`),
    calculateTransport: (body) =>
      request('/transport/calculate', {
        method: 'POST',
        body: JSON.stringify(body)
      }),
    getAlerts: (params) => request(`/alerts${qs(params)}`),
    chatAssistant: (body) =>
      request('/assistant/chat', {
        method: 'POST',
        body: JSON.stringify(body)
      })
  };
})();
