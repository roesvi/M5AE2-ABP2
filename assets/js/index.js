// Polyfills para compatibilidad
import 'core-js/stable';
import 'regenerator-runtime/runtime';

// Importar estilos
import '../css/styles.css';

// Importar datos directamente
import entregasData from './data.json';

// Función flecha con parámetros por defecto
const processDeliveries = (deliveries = [], options = {}) => {
    // Usando Map para gestionar direcciones (sin duplicados)
    const addressMap = new Map();
    
    // Procesar entregas y sumar paquetes
    deliveries.forEach(({ direccion, paquetes }) => {
        if (addressMap.has(direccion)) {
            const currentPackages = addressMap.get(direccion);
            addressMap.set(direccion, currentPackages + paquetes);
        } else {
            addressMap.set(direccion, paquetes);
        }
    });
    
    // Convertir Map a array y ordenar por cantidad de paquetes (descendente)
    const sortedDeliveries = [...addressMap.entries()]
        .map(([direccion, paquetes]) => ({ direccion, paquetes }))
        .sort((a, b) => b.paquetes - a.paquetes);
    
    return sortedDeliveries;
};

// Función para generar reporte con template literals
const generateReport = (processedData, title = 'Reporte de Rutas Optimizadas') => {
    // Destructuring para obtener propiedades
    const { length: totalAddresses } = processedData;
    const totalPackages = processedData.reduce((sum, { paquetes }) => sum + paquetes, 0);
    
    let reportHTML = `
        <h3>${title}</h3>
        <p><strong>Total de direcciones únicas:</strong> ${totalAddresses}</p>
        <p><strong>Total de paquetes:</strong> ${totalPackages}</p>
        <div class="deliveries-list">
    `;
    
    // Generar tarjetas para cada dirección
    processedData.forEach(({ direccion, paquetes }) => {
        let priorityClass = 'priority-low';
        if (paquetes >= 5) priorityClass = 'priority-high';
        else if (paquetes >= 3) priorityClass = 'priority-medium';
        
        reportHTML += `
            <div class="report-card ${priorityClass}">
                <p class="address">${direccion}</p>
                <p class="packages">Paquetes: ${paquetes}</p>
            </div>
        `;
    });
    
    reportHTML += `</div>`;
    return reportHTML;
};

// Función principal
const main = () => {
    // Mostrar datos de entrada en formato legible
    const inputDataElement = document.getElementById('inputData');
    inputDataElement.textContent = JSON.stringify(entregasData, null, 2);
    
    // Procesar datos
    const processedData = processDeliveries(entregasData);
    
    // Generar y mostrar reporte
    const reportElement = document.getElementById('report');
    reportElement.innerHTML = generateReport(processedData);
};

// Ejecutar la función principal
main();