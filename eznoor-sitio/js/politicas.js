/* ===================================================================
   PÁGINA "POLÍTICA DE RESERVAS Y PAGOS"
   Los números (porcentaje, horas, plazo) salen de config.js.
   El texto de cada punto se edita aquí, en español y en inglés.
   =================================================================== */
window.pageRender = function(){
  const b = $('#backLink'); if (b) b.href = LINKS.inicio;
  const plazo = L(SITE.plazoEntrega);
  const rest = 100 - SITE.reservaPct, w = SITE.semanasEnlace;
  $('#politica').innerHTML = P(`
      <h3>1. Reserva de la fecha</h3><p>Tu fecha se aparta por ${SITE.horasVigencia} horas desde la confirmación. Para asegurarla se requiere un depósito del ${SITE.reservaPct}% del total (o según lo acordado vía WhatsApp). Sin depósito, el espacio se libera.</p>
      <h3>2. Pago final</h3><p>El saldo (${rest}%) se cancela después del evento, por el medio acordado. Mientras no se complete, se entrega solo la mitad de las fotografías. El resto, las fotos editadas y el video se envían al recibir el saldo.</p>
      <h3>3. Cancelaciones y cambios</h3><ul><li>Puedes reprogramar sin costo si avisas con al menos 7 días de anticipación, según disponibilidad.</li><li>Si cancelas, el depósito no es reembolsable, porque la fecha quedó bloqueada para ti.</li><li>Con menos de 72 horas de aviso no es posible reprogramar sin costo.</li></ul>
      <h3>4. Cobertura y horas extra</h3><p>El tiempo de cobertura empieza al llegar al lugar del evento. Si el evento se extiende, cada hora extra tiene un costo adicional. Se solicita de antemano un lugar seguro para el equipo y un espacio de parqueo accesible. Si no se incluye alimentación para el equipo, se procederá a hacer una pausa corta para que pueda merendar.</p>
      <h3>5. Entrega</h3><p>Las fotografías se entregan en la nube, en alta definición, en un plazo de ${esc(plazo)}. El enlace estará activo por al menos ${w} semanas, así que te recomendamos descargarlas y guardarlas.</p>
      <h3>6. Clima y drone</h3><p>El drone se usa solo en espacios abiertos y con buen clima. Si las condiciones no lo permiten, ese extra no se cobra.</p>
      <h3>7. Uso de las imágenes</h3><p>Las fotografías son para tu uso personal. Podemos usar algunas en nuestro portafolio y redes. Si prefieres que no, avísanos antes del evento.</p>`, `
      <h3>1. Booking your date</h3><p>Your date is held for ${SITE.horasVigencia} hours from confirmation. To secure it, a deposit of ${SITE.reservaPct}% of the total is required (or as agreed via WhatsApp). Without a deposit, the slot is released.</p>
      <h3>2. Final payment</h3><p>The balance (${rest}%) is paid after the event by the agreed method. Until it is completed, only half of the photographs are delivered. The rest, the edited photos and the video are sent once the balance is received.</p>
      <h3>3. Cancellations and changes</h3><ul><li>You can reschedule at no cost with at least 7 days’ notice, subject to availability.</li><li>If you cancel, the deposit is non-refundable, since the date was blocked for you.</li><li>With less than 72 hours’ notice, rescheduling at no cost is not possible.</li></ul>
      <h3>4. Coverage and extra hours</h3><p>Coverage time starts on arrival at the event venue. If the event runs longer, each extra hour carries an additional cost. A safe place for the equipment and accessible parking are requested in advance. If no meal is provided for the team, a short break will be taken so the team can have something to eat.</p>
      <h3>5. Delivery</h3><p>Photographs are delivered to the cloud in high definition within ${esc(plazo)}. The link stays active for at least ${w} weeks, so we recommend downloading and saving them.</p>
      <h3>6. Weather and drone</h3><p>The drone is only used in open spaces and good weather. If conditions don’t allow it, that extra is not charged.</p>
      <h3>7. Use of images</h3><p>Photos are for your personal use. We may use some in our portfolio and social media. If you prefer we don’t, let us know before the event.</p>`);
};
