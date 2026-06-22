import React, { useState, useRef } from 'react';
import { MessageCircle, Plus, Trash2, Edit2, X, Download, Phone, LogOut } from 'lucide-react';

const PetStoreAxm = () => {
  // Estado de autenticación - Acceso por URL oculta
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const ADMIN_PASSWORD = 'petstore123'; // CAMBIAR ANTES DE PUBLICAR

  // Estado de configuración
  const [storeConfig, setStoreConfig] = useState({
    guaranteeText: 'Garantizamos que tu mascota llega en perfecto estado de salud o reembolso total',
    waPhoneNumber: '+573001234567' // Número WhatsApp para recibir órdenes
  });

  const [editingConfig, setEditingConfig] = useState(false);
  const [configForm, setConfigForm] = useState({...storeConfig});

  // Estado de mascotas
  const [pets, setPets] = useState([
    {
      id: 1,
      name: 'Luna',
      species: 'Gato',
      breed: 'Persa',
      age: '2 años',
      price: 450,
      image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"%3E%3Crect fill="%23FFE5B4" width="200" height="200"/%3E%3Ccircle cx="100" cy="100" r="60" fill="%23FFA500"/%3E%3Ccircle cx="80" cy="85" r="8" fill="%23000"/%3E%3Ccircle cx="120" cy="85" r="8" fill="%23000"/%3E%3Cpath d="M 100 100 L 95 110 L 100 115 L 105 110 Z" fill="%23000"/%3E%3C/svg%3E',
      available: true,
      description: 'Gata adorable y cariñosa, perfecta para familias',
      color: 'Blanco y gris',
      vaccinated: true,
      microchip: true
    },
    {
      id: 2,
      name: 'Max',
      species: 'Perro',
      breed: 'Golden Retriever',
      age: '1 año',
      price: 800,
      image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"%3E%3Crect fill="%23FFE5B4" width="200" height="200"/%3E%3Cellipse cx="100" cy="110" rx="50" ry="55" fill="%23DAA520"/%3E%3Ccircle cx="100" cy="65" r="35" fill="%23DAA520"/%3E%3Ccircle cx="75" cy="75" r="15" fill="%23DAA520"/%3E%3Ccircle cx="125" cy="75" r="15" fill="%23DAA520"/%3E%3Ccircle cx="85" cy="60" r="6" fill="%23000"/%3E%3Ccircle cx="115" cy="60" r="6" fill="%23000"/%3E%3C/svg%3E',
      available: true,
      description: 'Perro amigable, juguetón y excelente con niños',
      color: 'Dorado',
      vaccinated: true,
      microchip: true
    }
  ]);

  const [cart, setCart] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [cartView, setCartView] = useState(false);
  const [showVetInfo, setShowVetInfo] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    name: '',
    species: '',
    breed: '',
    age: '',
    price: '',
    description: '',
    color: '',
    vaccinated: false,
    microchip: false,
    image: null
  });

  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    phone: '',
    email: '',
    address: ''
  });

  // Veterinarios asociados
  const veterinarians = [
    {
      name: 'Dr. Carlos Mendoza',
      specialty: 'Medicina General',
      phone: '+57 300 123 4567',
      email: 'carlos@vetclinica.com',
      experience: '15 años'
    },
    {
      name: 'Dra. Ana Rodríguez',
      specialty: 'Cirugía Veterinaria',
      phone: '+57 310 987 6543',
      email: 'ana@vetclinica.com',
      experience: '12 años'
    },
    {
      name: 'Dr. Juan Torres',
      specialty: 'Dermatología',
      phone: '+57 320 654 3210',
      email: 'juan@vetclinica.com',
      experience: '10 años'
    }
  ];

  // FUNCIONES DE AUTENTICACIÓN OCULTA
  const handleSecretLogin = (password) => {
    if (password === ADMIN_PASSWORD) {
      setIsAdmin(true);
      setAdminPassword('');
      setShowAdminPanel(false);
    } else {
      alert('❌ Contraseña incorrecta');
      setAdminPassword('');
    }
  };

  const handleAdminLogout = () => {
    setIsAdmin(false);
    setAdminPassword('');
    setShowAdminPanel(false);
    setShowModal(false);
    setEditingConfig(false);
  };

  // Atajo de teclado para panel admin (Ctrl+Alt+A)
  React.useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.ctrlKey && e.altKey && e.key === 'a') {
        e.preventDefault();
        setShowAdminPanel(!showAdminPanel);
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [showAdminPanel]);

  // FUNCIONES ADMIN
  const handleAddPet = () => {
    setFormData({
      name: '',
      species: '',
      breed: '',
      age: '',
      price: '',
      description: '',
      color: '',
      vaccinated: false,
      microchip: false,
      image: null
    });
    setImagePreview(null);
    setEditingId(null);
    setShowModal(true);
  };

  const handleEditPet = (pet) => {
    setFormData(pet);
    setImagePreview(pet.image);
    setEditingId(pet.id);
    setShowModal(true);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        setFormData({...formData, image: reader.result});
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSavePet = () => {
    if (formData.name && formData.species && formData.price) {
      if (editingId) {
        setPets(pets.map(p => 
          p.id === editingId 
            ? { 
                ...formData, 
                id: editingId, 
                image: imagePreview || p.image,
                available: true
              } 
            : p
        ));
      } else {
        const newPet = {
          ...formData,
          id: Math.max(...pets.map(p => p.id), 0) + 1,
          available: true,
          image: imagePreview
        };
        setPets([...pets, newPet]);
      }
      setShowModal(false);
      setImagePreview(null);
    }
  };

  const handleDeletePet = (id) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar esta mascota?')) {
      setPets(pets.filter(p => p.id !== id));
    }
  };

  const handleSaveConfig = () => {
    setStoreConfig({...configForm});
    setEditingConfig(false);
  };

  // FUNCIONES DE CARRITO
  const addToCart = (pet) => {
    const existingItem = cart.find(item => item.id === pet.id);
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === pet.id 
          ? { ...item, quantity: item.quantity + 1 } 
          : item
      ));
    } else {
      setCart([...cart, { ...pet, quantity: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      removeFromCart(id);
    } else {
      setCart(cart.map(item => 
        item.id === id 
          ? { ...item, quantity } 
          : item
      ));
    }
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  // MENSAJE WHATSAPP
  const generateWhatsappMessage = () => {
    let message = '🐾 *PETSTORE AXM - SOLICITUD DE COMPRA* 🐾\n\n';
    message += `*Cliente:* ${customerInfo.name}\n`;
    message += `*Teléfono:* ${customerInfo.phone}\n`;
    message += `*Email:* ${customerInfo.email}\n`;
    message += `*Dirección:* ${customerInfo.address}\n\n`;
    message += '━━━━━━━━━━━━━━━━━━━━━━━\n';
    message += '*MASCOTAS SOLICITADAS:*\n';
    message += '━━━━━━━━━━━━━━━━━━━━━━━\n\n';
    
    cart.forEach((item, index) => {
      message += `${index + 1}. *${item.name}*\n`;
      message += `   Especie: ${item.species}\n`;
      message += `   Raza: ${item.breed}\n`;
      message += `   Edad: ${item.age}\n`;
      message += `   Precio: $${item.price}\n`;
      message += `   Cantidad: ${item.quantity}\n`;
      message += `   Subtotal: $${item.price * item.quantity}\n`;
      message += `   ✓ Vacunado: ${item.vaccinated ? 'Sí' : 'No'}\n`;
      message += `   ✓ Microchip: ${item.microchip ? 'Sí' : 'No'}\n\n`;
    });

    message += '━━━━━━━━━━━━━━━━━━━━━━━\n';
    message += `*TOTAL A PAGAR: $${cartTotal}*\n`;
    message += '━━━━━━━━━━━━━━━━━━━━━━━\n\n';
    message += '✨ *SERVICIOS INCLUIDOS EN LA COMPRA:*\n';
    message += '👨‍⚕️ Vinculación con veterinario especializado\n';
    message += '📋 Documentación completa (certificados, vacunas)\n';
    message += '🏥 Consulta veterinaria inicial GRATIS\n';
    message += '🎓 Asesoramiento de cuidados básicos\n\n';
    message += 'Esperamos tu confirmación para proceder con la entrega.\n';
    message += 'Gracias por confiar en PETSTORE AXM 🐾';

    return encodeURIComponent(message);
  };

  const handleWhatsappCheckout = () => {
    if (customerInfo.name && customerInfo.phone && cart.length > 0) {
      const phoneNumber = customerInfo.phone.replace(/\D/g, '');
      const finalPhone = phoneNumber.startsWith('57') ? phoneNumber : '57' + phoneNumber;
      const message = generateWhatsappMessage();
      window.open(`https://wa.me/${finalPhone}?text=${message}`, '_blank');
    }
  };

  const downloadCartSummary = () => {
    let summary = 'PETSTORE AXM - RESUMEN DE CARRITO\n\n';
    summary += `Fecha: ${new Date().toLocaleDateString('es-CO')}\n\n`;
    summary += `Cliente: ${customerInfo.name}\n`;
    summary += `Teléfono: ${customerInfo.phone}\n`;
    summary += `Email: ${customerInfo.email}\n\n`;
    summary += '─────────────────────────────\n';
    summary += 'MASCOTAS:\n';
    summary += '─────────────────────────────\n\n';

    cart.forEach((item, index) => {
      summary += `${index + 1}. ${item.name} (${item.species})\n`;
      summary += `   Raza: ${item.breed}\n`;
      summary += `   Precio: $${item.price} x ${item.quantity} = $${item.price * item.quantity}\n\n`;
    });

    summary += '─────────────────────────────\n';
    summary += `TOTAL: $${cartTotal}\n`;
    summary += '─────────────────────────────\n';

    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(summary));
    element.setAttribute('download', 'petstore_axm_carrito.txt');
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  // PANEL ADMIN OCULTO
  const AdminPanel = () => (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000, padding: '20px' }}>
      <div style={{ background: 'white', borderRadius: '20px', padding: '30px', maxWidth: '900px', width: '100%', maxHeight: '90vh', overflowY: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1a1a1a', margin: 0 }}>
            🔐 Panel de Administración
          </h2>
          <button 
            onClick={handleAdminLogout}
            style={{ background: '#fff0f5', border: '2px solid #ff6b9d', color: '#ff6b9d', padding: '10px 18px', borderRadius: '10px', cursor: 'pointer', fontWeight: '600', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            <LogOut size={16} /> Salir
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '25px' }}>
          {/* Sección Mascotas */}
          <div style={{ background: '#e8f5e9', borderRadius: '15px', padding: '20px', border: '2px solid #4caf50' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '20px', color: '#1a1a1a' }}>
              🐾 Gestionar Mascotas ({pets.length})
            </h3>
            <button 
              onClick={handleAddPet}
              style={{ 
                width: '100%',
                background: 'linear-gradient(135deg, #4caf50 0%, #388e3c 100%)',
                color: 'white',
                border: 'none',
                padding: '12px 20px',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer',
                marginBottom: '15px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px'
              }}
            >
              <Plus size={18} /> Agregar nueva mascota
            </button>

            <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
              {pets.map(pet => (
                <div key={pet.id} style={{ background: 'white', padding: '10px', borderRadius: '8px', marginBottom: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid #c8e6c9' }}>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: '600', margin: '0 0 4px 0', color: '#1a1a1a' }}>{pet.name}</p>
                    <p style={{ fontSize: '12px', color: '#888', margin: 0 }}>${pet.price} - {pet.species}</p>
                  </div>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button
                      onClick={() => handleEditPet(pet)}
                      style={{ background: '#fff9e6', border: '1px solid #fbc02d', color: '#f57f17', padding: '6px 10px', borderRadius: '6px', cursor: 'pointer', fontSize: '12px', fontWeight: '600' }}
                    >
                      ✏️
                    </button>
                    <button
                      onClick={() => handleDeletePet(pet.id)}
                      style={{ background: '#fff0f5', border: '1px solid #ff6b9d', color: '#ff6b9d', padding: '6px 10px', borderRadius: '6px', cursor: 'pointer', fontSize: '12px', fontWeight: '600' }}
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sección Garantía */}
          <div style={{ background: '#f0e8ff', borderRadius: '15px', padding: '20px', border: '2px solid #8b5cf6' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '15px', color: '#1a1a1a' }}>
              🔄 Editar Garantía de Salud
            </h3>
            {!editingConfig ? (
              <>
                <div style={{ background: 'white', padding: '15px', borderRadius: '8px', marginBottom: '15px', border: '1px solid #d580ff', fontSize: '13px', color: '#666', lineHeight: '1.6', minHeight: '80px' }}>
                  {storeConfig.guaranteeText}
                </div>
                <button 
                  onClick={() => {
                    setConfigForm({...storeConfig});
                    setEditingConfig(true);
                  }}
                  style={{ 
                    width: '100%',
                    background: '#8b5cf6',
                    color: 'white',
                    border: 'none',
                    padding: '10px',
                    borderRadius: '8px',
                    fontSize: '14px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px'
                  }}
                >
                  <Edit2 size={16} /> Editar texto
                </button>
              </>
            ) : (
              <>
                <textarea
                  value={configForm.guaranteeText}
                  onChange={(e) => setConfigForm({...configForm, guaranteeText: e.target.value})}
                  style={{ 
                    width: '100%', 
                    padding: '12px', 
                    borderRadius: '8px', 
                    border: '1px solid #d580ff', 
                    fontSize: '13px',
                    minHeight: '100px',
                    fontFamily: 'inherit',
                    boxSizing: 'border-box',
                    marginBottom: '10px'
                  }}
                />
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button 
                    onClick={handleSaveConfig}
                    style={{ 
                      flex: 1,
                      background: '#4caf50',
                      color: 'white',
                      border: 'none',
                      padding: '10px',
                      borderRadius: '8px',
                      fontSize: '14px',
                      fontWeight: '600',
                      cursor: 'pointer'
                    }}
                  >
                    ✓ Guardar
                  </button>
                  <button 
                    onClick={() => setEditingConfig(false)}
                    style={{ 
                      flex: 1,
                      background: '#fff0f5',
                      border: '1px solid #ff6b9d',
                      color: '#ff6b9d',
                      padding: '10px',
                      borderRadius: '8px',
                      fontSize: '14px',
                      fontWeight: '600',
                      cursor: 'pointer'
                    }}
                  >
                    ✕ Cancelar
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Sección WhatsApp */}
          <div style={{ background: '#e8f5e9', borderRadius: '15px', padding: '20px', border: '2px solid #4caf50' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '15px', color: '#1a1a1a' }}>
              💬 WhatsApp de Recepción
            </h3>
            <div style={{ background: 'white', padding: '12px', borderRadius: '8px', marginBottom: '12px', border: '1px solid #c8e6c9', fontSize: '13px', color: '#666', wordBreak: 'break-all' }}>
              {storeConfig.waPhoneNumber}
            </div>
            <p style={{ fontSize: '12px', color: '#888', marginBottom: '12px' }}>Los clientes enviarán sus pedidos a este número por WhatsApp</p>
            <button 
              onClick={() => window.open(`https://wa.me/${storeConfig.waPhoneNumber.replace(/\D/g, '')}`, '_blank')}
              style={{ 
                width: '100%',
                background: '#25d366',
                color: 'white',
                border: 'none',
                padding: '10px',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              Abrir en WhatsApp
            </button>
          </div>
        </div>

        <div style={{ marginTop: '25px', padding: '15px', background: '#fff3cd', borderRadius: '10px', border: '1px solid #ffc107', fontSize: '12px', color: '#856404' }}>
          <strong>💡 Tips:</strong> Presiona Ctrl+Alt+A para acceder rápidamente al panel. Cambia la contraseña regularmente por seguridad.
        </div>
      </div>
    </div>
  );

  // INTERFAZ PRINCIPAL (COMO TIENDA NORMAL)
  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #fef3f8 0%, #e8f5e9 50%, #f0e8ff 100%)' }}>
      {/* Header - SIN INDICADOR DE ADMIN */}
      <header style={{ background: 'white', borderBottom: '2px solid #4caf50', padding: '20px 0', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
          <div>
            <div style={{ fontSize: '28px', fontWeight: 'bold', background: 'linear-gradient(135deg, #d580ff 0%, #4caf50 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              🐾 PETSTORE AXM
            </div>
            <p style={{ fontSize: '12px', color: '#888', margin: '5px 0 0 0' }}>Tu tienda de mascotas de confianza</p>
          </div>
          
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <button 
              onClick={() => setShowVetInfo(!showVetInfo)}
              style={{ 
                background: '#fff5f0', 
                color: '#d84d00',
                border: '2px solid #d84d00', 
                padding: '10px 18px', 
                borderRadius: '25px',
                fontSize: '14px',
                cursor: 'pointer',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
              title="Ver veterinarios asociados"
            >
              👨‍⚕️ Veterinarios
            </button>
            <button 
              onClick={() => setCartView(!cartView)}
              style={{ 
                background: '#8b5cf6', 
                color: 'white',
                border: 'none', 
                padding: '10px 18px', 
                borderRadius: '25px',
                fontSize: '14px',
                cursor: 'pointer',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
              title="Ir al carrito de compras"
            >
              🛒 Carrito ({cart.length})
            </button>
          </div>
        </div>
      </header>

      {/* Modal Admin Oculto */}
      {showAdminPanel && !isAdmin && (
        <div style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', background: 'white', borderRadius: '15px', padding: '30px', maxWidth: '400px', width: '90%', boxShadow: '0 10px 40px rgba(0,0,0,0.2)', zIndex: 1999 }}>
          <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '20px', color: '#1a1a1a', textAlign: 'center' }}>
            🔐 Acceso Restringido
          </h2>
          <input
            type="password"
            placeholder="Contraseña"
            value={adminPassword}
            onChange={(e) => setAdminPassword(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSecretLogin(adminPassword)}
            style={{ 
              width: '100%', 
              padding: '12px', 
              borderRadius: '8px', 
              border: '2px solid #8b5cf6',
              fontSize: '14px',
              boxSizing: 'border-box',
              marginBottom: '15px'
            }}
            autoFocus
          />
          <div style={{ display: 'flex', gap: '10px' }}>
            <button 
              onClick={() => handleSecretLogin(adminPassword)}
              style={{
                flex: 1,
                background: '#8b5cf6',
                color: 'white',
                border: 'none',
                padding: '10px',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              Ingresar
            </button>
            <button 
              onClick={() => setShowAdminPanel(false)}
              style={{
                flex: 1,
                background: '#f5f5f5',
                border: '1px solid #ddd',
                padding: '10px',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              Cancelar
            </button>
          </div>
        </div>
      )}

      {/* Panel Admin */}
      {isAdmin && showAdminPanel && <AdminPanel />}

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px' }}>
        
        {showVetInfo && (
          <div style={{ background: 'white', borderRadius: '20px', padding: '30px', marginBottom: '40px', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', borderLeft: '6px solid #d84d00' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
              <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1a1a1a', margin: 0 }}>
                👨‍⚕️ Veterinarios Asociados
              </h2>
              <button 
                onClick={() => setShowVetInfo(false)}
                style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer', color: '#888' }}
              >
                ✕
              </button>
            </div>
            
            <p style={{ color: '#666', marginBottom: '25px', fontSize: '14px' }}>
              Todos nuestros veterinarios están certificados y disponen de consulta inicial GRATIS para tu nueva mascota.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
              {veterinarians.map((vet, index) => (
                <div key={index} style={{ background: '#fef5f0', borderRadius: '15px', padding: '20px', border: '2px solid #d84d00' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '8px' }}>
                    {vet.name}
                  </h3>
                  <p style={{ fontSize: '14px', color: '#d84d00', fontWeight: '600', marginBottom: '12px' }}>
                    {vet.specialty}
                  </p>
                  <div style={{ fontSize: '13px', color: '#666', lineHeight: '1.8' }}>
                    <p style={{ margin: '8px 0' }}>
                      <strong>Experiencia:</strong> {vet.experience}
                    </p>
                    <p style={{ margin: '8px 0' }}>
                      <strong>📞</strong> {vet.phone}
                    </p>
                    <p style={{ margin: '8px 0' }}>
                      <strong>📧</strong> {vet.email}
                    </p>
                  </div>
                  <button
                    onClick={() => window.open(`tel:${vet.phone.replace(/\s/g, '')}`)}
                    style={{
                      width: '100%',
                      background: '#d84d00',
                      color: 'white',
                      border: 'none',
                      padding: '10px',
                      borderRadius: '8px',
                      marginTop: '15px',
                      cursor: 'pointer',
                      fontWeight: '600',
                      fontSize: '13px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px'
                    }}
                  >
                    <Phone size={16} /> Llamar
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {!cartView ? (
          <>
            {/* Bienvenida */}
            <div style={{ background: 'white', borderRadius: '20px', padding: '40px', marginBottom: '40px', boxShadow: '0 4px 20px rgba(139, 92, 246, 0.1)' }}>
              <h1 style={{ fontSize: '32px', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '10px' }}>
                ¡Bienvenido a PETSTORE AXM! 🎉
              </h1>
              <p style={{ fontSize: '16px', color: '#666', marginBottom: '20px', lineHeight: '1.6' }}>
                Encuentra tu mascota perfecta y disfruta de servicios veterinarios incluidos en cada compra. Todas nuestras mascotas vienen con documentación completa y garantía de salud.
              </p>
            </div>

            {/* Servicios incluidos */}
            <div style={{ background: 'white', borderRadius: '20px', padding: '30px', marginBottom: '40px', boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
              <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '20px', color: '#1a1a1a' }}>
                ✨ Servicios incluidos con tu compra
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
                <div style={{ background: '#f0e8ff', borderRadius: '15px', padding: '20px', border: '3px solid #d580ff' }}>
                  <div style={{ fontSize: '32px', marginBottom: '10px' }}>👨‍⚕️</div>
                  <h3 style={{ fontWeight: '600', marginBottom: '8px', color: '#1a1a1a' }}>Vinculación Veterinaria</h3>
                  <p style={{ fontSize: '14px', color: '#666' }}>Te conectamos con un veterinario especializado para el cuidado integral</p>
                </div>
                <div style={{ background: '#e8f5e9', borderRadius: '15px', padding: '20px', border: '3px solid #4caf50' }}>
                  <div style={{ fontSize: '32px', marginBottom: '10px' }}>📋</div>
                  <h3 style={{ fontWeight: '600', marginBottom: '8px', color: '#1a1a1a' }}>Documentación Completa</h3>
                  <p style={{ fontSize: '14px', color: '#666' }}>Certificados de salud, vacunas y documentos de adopción</p>
                </div>
                <div style={{ background: '#f5e8ff', borderRadius: '15px', padding: '20px', border: '3px solid #a78bfa' }}>
                  <div style={{ fontSize: '32px', marginBottom: '10px' }}>🏥</div>
                  <h3 style={{ fontWeight: '600', marginBottom: '8px', color: '#1a1a1a' }}>Consulta Inicial Gratis</h3>
                  <p style={{ fontSize: '14px', color: '#666' }}>Primera revisión veterinaria sin costo para tu nuevo amigo</p>
                </div>
                <div style={{ background: '#f0f8ff', borderRadius: '15px', padding: '20px', border: '3px solid #2196f3' }}>
                  <div style={{ fontSize: '32px', marginBottom: '10px' }}>🎓</div>
                  <h3 style={{ fontWeight: '600', marginBottom: '8px', color: '#1a1a1a' }}>Asesoramiento</h3>
                  <p style={{ fontSize: '14px', color: '#666' }}>Guía completa sobre cuidados, alimentación y comportamiento</p>
                </div>
                <div style={{ background: '#fffde7', borderRadius: '15px', padding: '20px', border: '3px solid #fbc02d' }}>
                  <div style={{ fontSize: '32px', marginBottom: '10px' }}>🔄</div>
                  <h3 style={{ fontWeight: '600', marginBottom: '8px', color: '#1a1a1a' }}>Garantía de Salud</h3>
                  <p style={{ fontSize: '14px', color: '#666' }}>{storeConfig.guaranteeText}</p>
                </div>
              </div>
            </div>

            {/* Catálogo de mascotas */}
            <div>
              <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '30px', color: '#1a1a1a' }}>
                🐾 Mascotas disponibles ({pets.length})
              </h2>
              {pets.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '60px 20px', background: 'white', borderRadius: '20px', boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
                  <p style={{ fontSize: '18px', color: '#888' }}>No hay mascotas disponibles en este momento</p>
                </div>
              ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '25px' }}>
                  {pets.map(pet => (
                    <div 
                      key={pet.id}
                      style={{
                        background: 'white',
                        borderRadius: '20px',
                        overflow: 'hidden',
                        boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-8px)';
                        e.currentTarget.style.boxShadow = '0 12px 30px rgba(139, 92, 246, 0.25)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.08)';
                      }}
                    >
                      {/* Imagen */}
                      <div style={{ background: 'linear-gradient(135deg, #fef3f8 0%, #e8f5e9 50%, #f0e8ff 100%)', padding: '0', height: '250px', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                        {pet.image ? (
                          <img 
                            src={pet.image} 
                            alt={pet.name}
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          />
                        ) : (
                          <div style={{ fontSize: '100px' }}>🐾</div>
                        )}
                      </div>

                      {/* Contenido */}
                      <div style={{ padding: '20px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '10px' }}>
                          <div>
                            <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '4px', color: '#1a1a1a' }}>
                              {pet.name}
                            </h3>
                            <p style={{ fontSize: '13px', color: '#888' }}>
                              {pet.breed} • {pet.age}
                            </p>
                          </div>
                          {pet.available && (
                            <span style={{ background: '#d4edda', color: '#155724', padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '600' }}>
                              ✓ Disponible
                            </span>
                          )}
                        </div>

                        <div style={{ background: '#f5f0ff', padding: '12px', borderRadius: '12px', marginBottom: '15px', fontSize: '13px', color: '#666' }}>
                          <p style={{ margin: '6px 0' }}><strong>🐾 Especie:</strong> {pet.species}</p>
                          <p style={{ margin: '6px 0' }}><strong>🎨 Color:</strong> {pet.color}</p>
                          <p style={{ margin: '6px 0', lineHeight: '1.4' }}><strong>📝</strong> {pet.description}</p>
                          <div style={{ marginTop: '10px', paddingTop: '10px', borderTop: '1px solid #e0d4f7' }}>
                            <p style={{ margin: '4px 0', fontSize: '12px' }}>
                              {pet.vaccinated && '💉 Vacunado'}
                              {pet.vaccinated && pet.microchip && ' • '}
                              {pet.microchip && '📍 Con microchip'}
                            </p>
                          </div>
                        </div>

                        <div style={{ fontSize: '22px', fontWeight: 'bold', color: '#8b5cf6', marginBottom: '15px' }}>
                          ${pet.price.toLocaleString()}
                        </div>

                        <button
                          onClick={() => addToCart(pet)}
                          style={{
                            width: '100%',
                            background: 'linear-gradient(135deg, #d580ff 0%, #8b5cf6 100%)',
                            color: 'white',
                            border: 'none',
                            padding: '12px',
                            borderRadius: '12px',
                            fontWeight: '600',
                            cursor: 'pointer',
                            fontSize: '14px'
                          }}
                          title="Agregar al carrito"
                        >
                          🛒 Agregar al carrito
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        ) : (
          <>
            {/* Vista de carrito */}
            <div style={{ background: 'white', borderRadius: '20px', padding: '30px', maxWidth: '700px', margin: '0 auto', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
              <button 
                onClick={() => setCartView(false)}
                style={{ background: 'none', border: 'none', fontSize: '18px', cursor: 'pointer', marginBottom: '20px', color: '#8b5cf6', fontWeight: '600' }}
              >
                ← Volver al catálogo
              </button>

              <h1 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '25px', color: '#1a1a1a' }}>🛒 Mi carrito de compras</h1>

              {cart.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '60px 20px' }}>
                  <p style={{ fontSize: '18px', color: '#888', marginBottom: '20px' }}>Tu carrito está vacío 😢</p>
                  <button 
                    onClick={() => setCartView(false)}
                    style={{
                      background: 'linear-gradient(135deg, #d580ff 0%, #8b5cf6 100%)',
                      color: 'white',
                      border: 'none',
                      padding: '12px 24px',
                      borderRadius: '25px',
                      fontSize: '14px',
                      fontWeight: '600',
                      cursor: 'pointer'
                    }}
                  >
                    Ver mascotas disponibles
                  </button>
                </div>
              ) : (
                <>
                  <div style={{ marginBottom: '25px', maxHeight: '400px', overflowY: 'auto' }}>
                    {cart.map((item, index) => (
                      <div key={item.id} style={{ display: 'flex', gap: '15px', padding: '15px', background: index % 2 === 0 ? '#f5f0ff' : '#f9f7ff', borderRadius: '12px', marginBottom: '12px', alignItems: 'center' }}>
                        <div style={{ width: '60px', height: '60px', borderRadius: '10px', background: 'linear-gradient(135deg, #fef3f8 0%, #e8f5e9 50%, #f0e8ff 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          {item.image ? (
                            <img 
                              src={item.image}
                              alt={item.name}
                              style={{ width: '100%', height: '100%', borderRadius: '10px', objectFit: 'cover' }}
                            />
                          ) : (
                            <span style={{ fontSize: '28px' }}>🐾</span>
                          )}
                        </div>
                        <div style={{ flex: 1 }}>
                          <p style={{ fontWeight: '600', marginBottom: '4px', color: '#1a1a1a' }}>{item.name}</p>
                          <p style={{ fontSize: '12px', color: '#888', marginBottom: '4px' }}>{item.breed}</p>
                          <p style={{ fontSize: '14px', fontWeight: '600', color: '#8b5cf6' }}>${item.price.toLocaleString()}</p>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'white', padding: '6px', borderRadius: '8px' }}>
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            style={{ background: '#f0e8ff', border: 'none', width: '28px', height: '28px', borderRadius: '6px', cursor: 'pointer', fontWeight: '600', color: '#8b5cf6' }}
                          >
                            −
                          </button>
                          <span style={{ fontWeight: '600', minWidth: '30px', textAlign: 'center' }}>{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            style={{ background: '#f0e8ff', border: 'none', width: '28px', height: '28px', borderRadius: '6px', cursor: 'pointer', fontWeight: '600', color: '#8b5cf6' }}
                          >
                            +
                          </button>
                        </div>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          style={{ background: '#fff0f5', border: '1px solid #ff6b9d', color: '#ff6b9d', padding: '6px 10px', borderRadius: '6px', cursor: 'pointer', marginLeft: '10px', fontWeight: '600' }}
                        >
                          🗑️
                        </button>
                      </div>
                    ))}
                  </div>

                  <div style={{ borderTop: '2px solid #e0d4f7', paddingTop: '20px', marginBottom: '25px', background: '#f5f0ff', padding: '20px', borderRadius: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '18px', fontWeight: 'bold', color: '#8b5cf6' }}>
                      <span>Total a pagar:</span>
                      <span>${cartTotal.toLocaleString()}</span>
                    </div>
                    <p style={{ fontSize: '12px', color: '#888', marginTop: '8px' }}>El pago se realiza directamente con nuestro equipo por WhatsApp</p>
                  </div>

                  <div style={{ background: '#f0e8ff', padding: '20px', borderRadius: '15px', marginBottom: '25px', border: '2px solid #d580ff' }}>
                    <h3 style={{ fontWeight: '600', marginBottom: '15px', color: '#1a1a1a' }}>📋 Tus datos de contacto</h3>
                    <input
                      type="text"
                      placeholder="Tu nombre completo *"
                      value={customerInfo.name}
                      onChange={(e) => setCustomerInfo({...customerInfo, name: e.target.value})}
                      style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #d580ff', marginBottom: '10px', fontSize: '14px', boxSizing: 'border-box' }}
                    />
                    <input
                      type="tel"
                      placeholder="Tu teléfono WhatsApp (+57 318...) *"
                      value={customerInfo.phone}
                      onChange={(e) => setCustomerInfo({...customerInfo, phone: e.target.value})}
                      style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #d580ff', marginBottom: '10px', fontSize: '14px', boxSizing: 'border-box' }}
                    />
                    <input
                      type="email"
                      placeholder="Tu correo electrónico"
                      value={customerInfo.email}
                      onChange={(e) => setCustomerInfo({...customerInfo, email: e.target.value})}
                      style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #d580ff', marginBottom: '10px', fontSize: '14px', boxSizing: 'border-box' }}
                    />
                    <input
                      type="text"
                      placeholder="Tu dirección de entrega"
                      value={customerInfo.address}
                      onChange={(e) => setCustomerInfo({...customerInfo, address: e.target.value})}
                      style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #d580ff', fontSize: '14px', boxSizing: 'border-box' }}
                    />
                    <p style={{ fontSize: '12px', color: '#888', marginTop: '10px' }}>* Campos requeridos para completar la compra</p>
                  </div>

                  <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                    <button 
                      onClick={handleWhatsappCheckout}
                      disabled={!customerInfo.name || !customerInfo.phone}
                      style={{
                        flex: 1,
                        background: customerInfo.name && customerInfo.phone ? 'linear-gradient(135deg, #25d366 0%, #1a9e4f 100%)' : '#ccc',
                        color: 'white',
                        border: 'none',
                        padding: '16px',
                        borderRadius: '12px',
                        fontSize: '16px',
                        fontWeight: '700',
                        cursor: customerInfo.name && customerInfo.phone ? 'pointer' : 'not-allowed',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '10px'
                      }}
                    >
                      <MessageCircle size={20} /> Comprar por WhatsApp
                    </button>
                    <button 
                      onClick={downloadCartSummary}
                      style={{
                        background: '#fff5f0',
                        border: '2px solid #d84d00',
                        color: '#d84d00',
                        padding: '14px 16px',
                        borderRadius: '12px',
                        fontSize: '14px',
                        fontWeight: '700',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px'
                      }}
                    >
                      <Download size={18} /> Descargar
                    </button>
                  </div>

                  <div style={{ background: '#e8f5e9', border: '2px solid #4caf50', borderRadius: '12px', padding: '15px', fontSize: '13px', color: '#2e7d32', lineHeight: '1.6' }}>
                    <strong>✓ Garantizado:</strong> {storeConfig.guaranteeText}
                  </div>
                </>
              )}
            </div>
          </>
        )}
      </div>

      {/* Modal para agregar/editar mascota (SOLO ADMIN) */}
      {showModal && isAdmin && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '20px' }}>
          <div style={{ background: 'white', borderRadius: '20px', padding: '30px', maxWidth: '500px', width: '100%', maxHeight: '90vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '22px', fontWeight: 'bold', margin: 0, color: '#1a1a1a' }}>
                {editingId ? '✏️ Editar mascota' : '➕ Agregar nueva mascota'}
              </h2>
              <button 
                onClick={() => setShowModal(false)}
                style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer', color: '#888', padding: 0 }}
              >
                ✕
              </button>
            </div>

            {/* Foto */}
            <div style={{ marginBottom: '20px', textAlign: 'center' }}>
              <div 
                style={{ 
                  width: '100%', 
                  height: '200px', 
                  background: 'linear-gradient(135deg, #fef3f8 0%, #e8f5e9 50%, #f0e8ff 100%)',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '15px',
                  border: '2px dashed #4caf50',
                  cursor: 'pointer',
                  overflow: 'hidden'
                }}
                onClick={() => fileInputRef.current?.click()}
              >
                {imagePreview ? (
                  <img 
                    src={imagePreview} 
                    alt="preview"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                ) : (
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '40px', marginBottom: '10px' }}>📸</div>
                    <p style={{ color: '#888', fontSize: '14px', margin: 0 }}>Haz clic para subir foto</p>
                  </div>
                )}
              </div>
              <input 
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                style={{ display: 'none' }}
              />
              {imagePreview && (
                <button 
                  onClick={() => {
                    setImagePreview(null);
                    setFormData({...formData, image: null});
                  }}
                  style={{ color: '#4caf50', border: 'none', background: 'none', cursor: 'pointer', fontSize: '12px', textDecoration: 'underline' }}
                >
                  Cambiar foto
                </button>
              )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <input
                type="text"
                placeholder="Nombre de la mascota *"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                style={{ padding: '12px', borderRadius: '8px', border: '1px solid #4caf50', fontSize: '14px', boxSizing: 'border-box' }}
              />
              <select
                value={formData.species}
                onChange={(e) => setFormData({...formData, species: e.target.value})}
                style={{ padding: '12px', borderRadius: '8px', border: '1px solid #4caf50', fontSize: '14px', boxSizing: 'border-box' }}
              >
                <option value="">Selecciona especie *</option>
                <option value="Perro">🐕 Perro</option>
                <option value="Gato">🐱 Gato</option>
                <option value="Pájaro">🐦 Pájaro</option>
                <option value="Conejo">🐰 Conejo</option>
                <option value="Hamster">🐹 Hamster</option>
              </select>
              <input
                type="text"
                placeholder="Raza"
                value={formData.breed}
                onChange={(e) => setFormData({...formData, breed: e.target.value})}
                style={{ padding: '12px', borderRadius: '8px', border: '1px solid #4caf50', fontSize: '14px', boxSizing: 'border-box' }}
              />
              <input
                type="text"
                placeholder="Edad (ej: 2 años, 6 meses)"
                value={formData.age}
                onChange={(e) => setFormData({...formData, age: e.target.value})}
                style={{ padding: '12px', borderRadius: '8px', border: '1px solid #4caf50', fontSize: '14px', boxSizing: 'border-box' }}
              />
              <input
                type="text"
                placeholder="Color/Características físicas"
                value={formData.color}
                onChange={(e) => setFormData({...formData, color: e.target.value})}
                style={{ padding: '12px', borderRadius: '8px', border: '1px solid #4caf50', fontSize: '14px', boxSizing: 'border-box' }}
              />
              <input
                type="number"
                placeholder="Precio *"
                value={formData.price}
                onChange={(e) => setFormData({...formData, price: e.target.value})}
                style={{ padding: '12px', borderRadius: '8px', border: '1px solid #4caf50', fontSize: '14px', boxSizing: 'border-box' }}
              />
              <textarea
                placeholder="Descripción de la mascota"
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                style={{ padding: '12px', borderRadius: '8px', border: '1px solid #4caf50', fontSize: '14px', minHeight: '80px', fontFamily: 'inherit', boxSizing: 'border-box' }}
              />

              <div style={{ background: '#e8f5e9', padding: '15px', borderRadius: '10px', marginBottom: '10px', border: '1px solid #4caf50' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', marginBottom: '10px' }}>
                  <input 
                    type="checkbox"
                    checked={formData.vaccinated}
                    onChange={(e) => setFormData({...formData, vaccinated: e.target.checked})}
                    style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                  />
                  <span style={{ fontSize: '14px', fontWeight: '500', color: '#1a1a1a' }}>💉 Mascota vacunada</span>
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                  <input 
                    type="checkbox"
                    checked={formData.microchip}
                    onChange={(e) => setFormData({...formData, microchip: e.target.checked})}
                    style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                  />
                  <span style={{ fontSize: '14px', fontWeight: '500', color: '#1a1a1a' }}>📍 Tiene microchip</span>
                </label>
              </div>

              <button 
                onClick={handleSavePet}
                disabled={!formData.name || !formData.species || !formData.price}
                style={{
                  background: formData.name && formData.species && formData.price ? 'linear-gradient(135deg, #4caf50 0%, #388e3c 100%)' : '#ccc',
                  color: 'white',
                  border: 'none',
                  padding: '14px',
                  borderRadius: '8px',
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: formData.name && formData.species && formData.price ? 'pointer' : 'not-allowed',
                  marginTop: '10px'
                }}
              >
                {editingId ? '💾 Guardar cambios' : '✅ Agregar mascota'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PetStoreAxm;
