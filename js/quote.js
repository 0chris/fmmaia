(() => {
  // Public URL of the future Azure Function. Never put Graph credentials here.
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
  const graphTest = local && location.port === '4003' && !!document.querySelector('meta[name="fm-test"][content="graph"]');
  const endpoint = graphTest ? '/api/quote' : '';
  const demo = local && location.port === '4002' &&
    new URLSearchParams(location.search).get('simular') === '1';
  const form = document.querySelector('#quote');
  if (!demo && !endpoint) return;

  const send = form.querySelector('button');
  const alert = form.querySelector('[role=alert]');
  const failure = form.querySelector('.test-failure input');
  const result = document.querySelector('.result');
  const label = graphTest ? 'Enviar email de teste' : demo ? 'Simular envio do pedido' : send.textContent;
  const fields = [...form.querySelectorAll('.quote-fields input, select, textarea')];
  let requestId;

  function validate(field) {
    const value = field.value.trim();
    if (field.required && !value) return 'Preencha este campo.';
    if (field.name === 'email' && (field.validity.typeMismatch || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value))) {
      return 'Indique um email válido.';
    }
    if (field.name === 'phone' && value && !/^\+?\d{7,15}$/.test(value.replace(/[\s()-]/g, ''))) {
      return 'Indique um telefone válido ou deixe o campo vazio.';
    }
    if (field.name === 'areaM2' && !field.validity.valid) {
      return 'Indique uma área positiva, com até duas casas decimais.';
    }
    return '';
  }

  function payload() {
    const data = Object.fromEntries(fields.map(field => [field.name, field.value.trim() || null]));
    if (data.areaM2) data.areaM2 = Number(data.areaM2);
    requestId ||= crypto.randomUUID();
    return {requestId, ...data, website: form.elements.website.value};
  }

  async function submit(data) {
    if (demo) {
      await new Promise(resolve => setTimeout(resolve, 450));
      if (failure.checked) throw new Error('Simulated failure');
      return;
    }
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(data),
      credentials: 'omit',
      redirect: 'error',
      signal: AbortSignal.timeout(15000)
    });
    if (!response.ok || (await response.json()).accepted !== true) throw new Error('Not confirmed');
  }

  form.addEventListener('input', event => {
    event.target.removeAttribute('aria-invalid');
    event.target.removeAttribute('aria-describedby');
    alert.textContent = '';
    if (fields.includes(event.target)) requestId = null;
  });

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (send.disabled) return;
    for (const field of fields) {
      const error = validate(field);
      if (error) {
        field.setAttribute('aria-invalid', 'true');
        field.setAttribute('aria-describedby', alert.id);
        alert.textContent = field.labels[0].firstChild.textContent.replace('*', '').trim() + ' — ' + error;
        field.focus();
        return;
      }
    }
    alert.textContent = '';
    const data = payload();
    send.disabled = true;
    send.textContent = demo ? 'A simular…' : 'A enviar…';
    fields.forEach(field => field.disabled = true);
    try {
      await submit(data);
      form.hidden = true;
      result.hidden = false;
      const heading = result.querySelector('h3');
      heading.textContent = graphTest ? 'Teste aceite pelo Microsoft 365' : demo ? 'Simulação concluída' : 'Pedido recebido';
      result.querySelector('p').textContent = graphTest ? 'Confirme a receção na caixa geral@fmmaia.pt.' : demo
        ? 'Não foi enviado nenhum email. Pode rever os dados abaixo ou voltar ao formulário.'
        : 'Obrigado pelo seu pedido. Entraremos em contacto para falar sobre a obra.';
      if (demo) {
        result.querySelector('details').hidden = false;
        result.querySelector('pre').textContent = JSON.stringify(data, null, 2);
        result.querySelector('button').textContent = 'Voltar ao formulário';
      } else {
        form.reset();
        requestId = null;
      }
      heading.focus();
    } catch {
      alert.textContent = demo
        ? 'Falha simulada. Desmarque a opção e tente novamente. Os campos continuam preenchidos.'
        : 'Não foi possível confirmar o envio. Tente novamente ou escreva para geral@fmmaia.pt.';
    } finally {
      fields.forEach(field => field.disabled = false);
      send.disabled = false;
      send.textContent = label;
    }
  });

  result.querySelector('button').addEventListener('click', () => {
    result.hidden = true;
    result.querySelector('details').open = false;
    result.querySelector('pre').textContent = '';
    form.hidden = false;
    fields[0].focus();
  });
  alert.id = 'quote-error';
  const notice = form.querySelector('.test-note');
  notice.hidden = !local;
  if (graphTest) {
    notice.textContent = 'Teste real · Este pedido envia um email para geral@fmmaia.pt através do Microsoft 365. Use apenas dados fictícios.';
  }
  form.querySelector('.test-failure').hidden = !demo;
  send.textContent = label;
  send.disabled = false;
  form.noValidate = true;
  const group = form.querySelector('fieldset');
  group.disabled = false;
  group.removeAttribute('aria-describedby');
  document.querySelector('#quote-unavailable').hidden = true;
  const cta = document.querySelector('.hero .cta');
  cta.href = '#contacto';
  cta.firstChild.textContent = 'Pedir orçamento ';
})();
