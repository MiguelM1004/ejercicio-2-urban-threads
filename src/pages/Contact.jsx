import { useState } from 'react';
import './Contact.css';

const camposIniciales = {
  nombre: '',
  apellidos: '',
  email: '',
  asunto: '',
  mensaje: '',
};

function Contact() {
  const [formData, setFormData] = useState(camposIniciales);
  const [enviado, setEnviado] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem('contacto_mensaje', JSON.stringify(formData));
    console.log('Formulario enviado:', formData);
    setEnviado(true);
    setFormData(camposIniciales);
    setTimeout(() => setEnviado(false), 4000);
  };

  return (
    <main className="contact-page">

      <div className="contact-header">
        <h2>CONTACTO</h2>
        <p>¿Tienes alguna pregunta? Nos encantaría escucharte</p>
      </div>

      <div className="contact-body">

        {/* Columna izquierda - Info */}
        <div className="contact-info">
          <h3>INFORMACIÓN DE CONTACTO</h3>

          <div className="info-item">
            <div className="info-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
            <div>
              <h4>DIRECCIÓN</h4>
              <p>Calle Urban Style 123<br />28001 Madrid, España</p>
            </div>
          </div>

          <div className="info-item">
            <div className="info-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.22 1.18 2 2 0 012.18 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.18 6.18l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z"/>
              </svg>
            </div>
            <div>
              <h4>TELÉFONO</h4>
              <p>+34 91 123 45 67</p>
            </div>
          </div>

          <div className="info-item">
            <div className="info-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
              </svg>
            </div>
            <div>
              <h4>EMAIL</h4>
              <p>info@urbanthreads.com</p>
            </div>
          </div>

          <div className="info-item">
            <div className="info-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
              </svg>
            </div>
            <div>
              <h4>HORARIO</h4>
              <p>Lun - Vie: 9:00 – 18:00<br />Sáb: 10:00 – 14:00</p>
            </div>
          </div>
        </div>

        {/* Columna derecha - Formulario */}
        <div className="contact-form-wrapper">
          <h3>ENVÍANOS UN MENSAJE</h3>

          <div className="form-demo-note">
            <strong>Demo:</strong> Este es un formulario de demostración. Los mensajes no se enviarán realmente.
          </div>

          {enviado && (
            <div className="success-msg">✓ Mensaje guardado correctamente</div>
          )}

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="nombre">NOMBRE</label>
                <input type="text" id="nombre" name="nombre" value={formData.nombre} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label htmlFor="apellidos">APELLIDOS</label>
                <input type="text" id="apellidos" name="apellidos" value={formData.apellidos} onChange={handleChange} required />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="email">EMAIL</label>
              <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label htmlFor="asunto">ASUNTO</label>
              <select id="asunto" name="asunto" value={formData.asunto} onChange={handleChange} required>
                <option value="">Selecciona un asunto</option>
                <option value="consulta">Consulta general</option>
                <option value="producto">Información de producto</option>
                <option value="pedido">Estado de pedido</option>
                <option value="devolucion">Devoluciones</option>
                <option value="otro">Otro</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="mensaje">MENSAJE</label>
              <textarea id="mensaje" name="mensaje" rows={5} value={formData.mensaje} onChange={handleChange} required />
            </div>

            <button type="submit" className="submit-btn">ENVIAR MENSAJE</button>
          </form>
        </div>

      </div>
    </main>
  );
}

export default Contact;
