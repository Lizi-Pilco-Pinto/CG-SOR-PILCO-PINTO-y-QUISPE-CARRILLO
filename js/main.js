// Funciones de navegación y utilidades generales
function showSection(sectionId) {
    // Ocultar todas las secciones
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Mostrar sección seleccionada
    document.getElementById(sectionId).classList.add('active');
    
    // Actualizar pestañas activas
    document.querySelectorAll('.tab').forEach(tab => {
        tab.classList.remove('active');
    });
    event.target.classList.add('active');
}

// Funciones auxiliares generales
function dotProduct(a, b) {
    return a.reduce((sum, ai, i) => sum + ai * b[i], 0);
}

function matrixVectorMultiply(A, x) {
    return A.map(row => dotProduct(row, x));
}

function computeResidual(A, b, x) {
    const Ax = matrixVectorMultiply(A, x);
    const residualVector = b.map((bi, i) => bi - Ax[i]);
    return Math.sqrt(dotProduct(residualVector, residualVector));
}

function getMatrixInputs(containerId, n) {
    const inputs = document.querySelectorAll(`#${containerId} input`);
    const matrix = [];
    
    for (let i = 0; i < n; i++) {
        const row = [];
        for (let j = 0; j < n; j++) {
            row.push(parseFloat(inputs[i * n + j].value));
        }
        matrix.push(row);
    }
    
    return matrix;
}

function getVectorInputs(containerId) {
    const inputs = document.querySelectorAll(`#${containerId} input`);
    return Array.from(inputs).map(input => parseFloat(input.value));
}

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    console.log('Sistema de Métodos Numéricos inicializado');
});