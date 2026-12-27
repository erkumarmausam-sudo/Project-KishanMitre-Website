/**
 * KishanMitre bilingual rule-based demo chatbot.
 */
window.KishanMitreAssistant = (function () {
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatSimpleBold(text) {
    return escapeHtml(text).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  }

  function appendMessage(text, role = 'bot') {
    const container = document.getElementById('chat-messages');
    if (!container) return;

    const div = document.createElement('div');
    div.className = role === 'user' ? 'km-msg-user' : 'km-msg-bot';
    div.innerHTML = role === 'user' ? escapeHtml(text) : formatSimpleBold(text);
    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
  }

  async function sendQuestion(text) {
    const clean = String(text || '').trim();
    if (!clean) return;

    const input = document.getElementById('assistant-input');
    const sendBtn = document.getElementById('assistant-send-btn');
    const state = window.KishanMitreDashboard.getState();
    const lang = window.KishanMitreI18n.getLanguage();

    appendMessage(clean, 'user');
    if (input) input.value = '';
    if (sendBtn) sendBtn.disabled = true;

    try {
      const response = await window.KishanMitreAPI.chatAssistant({
        message: clean,
        language: lang,
        cropId: state.cropId,
        state: state.state,
        district: state.district,
        mandi: state.mandi,
        horizon: state.horizon
      });
      appendMessage(response.data.reply, 'bot');
    } catch (err) {
      appendMessage(
        lang === 'hi'
          ? `त्रुटि: ${err.message}। कृपया जांचें कि बैकएंड सर्वर चल रहा है।`
          : `Sorry, could not reach the assistant API: ${err.message}`,
        'bot'
      );
    } finally {
      if (sendBtn) sendBtn.disabled = false;
      if (input) input.focus();
    }
  }

  function init() {
    const form = document.getElementById('assistant-form');
    const input = document.getElementById('assistant-input');

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        sendQuestion(input ? input.value : '');
      });
    }

    document.querySelectorAll('#assistant-suggestions .km-suggestion-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        sendQuestion(btn.textContent.trim());
      });
    });
  }

  return { init, sendQuestion };
})();
