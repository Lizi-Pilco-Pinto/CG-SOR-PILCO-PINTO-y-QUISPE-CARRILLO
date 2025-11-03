// Resolución para problema de viviendas
function solveHousing(method) {
    const A = getMatrixInputs('house-matrix', 4);
    const b = getVectorInputs('house-vector');
    
    let result;
    if (method === 'cg') {
        document.getElementById('house-sor-params').style.display = 'none';
        result = conjugateGradient(A, b);
    } else {
        document.getElementById('house-sor-params').style.display = 'grid';
        const omega = parseFloat(document.getElementById('house-omega').value);
        const tolerance = parseFloat(document.getElementById('house-tolerance').value);
        result = SOR(A, b, omega, 100, tolerance);
    }
    
    displayHousingResults(result, method);
}

function displayHousingResults(result, method) {
    const solution = result.solution;
    const expected = [-0.010600707, 0.268551237, 0.392226148, 0.667844523];
    
    let solutionHTML = `
        <table class="solution-table">
            <tr>
                <th>Parámetro</th>
                <th>Descripción</th>
                <th>Valor Calculado</th>
                <th>Valor Esperado</th>
                <th>Diferencia</th>
            </tr>
            <tr>
                <td>w₀</td>
                <td>Precio base del mercado</td>
                <td>${solution[0].toFixed(6)}</td>
                <td>${expected[0].toFixed(6)}</td>
                <td>${Math.abs(solution[0] - expected[0]).toFixed(6)}</td>
            </tr>
            <tr>
                <td>w₁</td>
                <td>Contribución por m²</td>
                <td>${solution[1].toFixed(6)}</td>
                <td>${expected[1].toFixed(6)}</td>
                <td>${Math.abs(solution[1] - expected[1]).toFixed(6)}</td>
            </tr>
            <tr>
                <td>w₂</td>
                <td>Contribución por habitación</td>
                <td>${solution[2].toFixed(6)}</td>
                <td>${expected[2].toFixed(6)}</td>
                <td>${Math.abs(solution[2] - expected[2]).toFixed(6)}</td>
            </tr>
            <tr>
                <td>w₃</td>
                <td>Efecto de antigüedad</td>
                <td>${solution[3].toFixed(6)}</td>
                <td>${expected[3].toFixed(6)}</td>
                <td>${Math.abs(solution[3] - expected[3]).toFixed(6)}</td>
            </tr>
        </table>
        <p><strong>Método utilizado:</strong> ${method.toUpperCase()}</p>
        <p><strong>Iteraciones realizadas:</strong> ${result.iterations.length}</p>
        <p><strong>Residual final:</strong> ${result.iterations[result.iterations.length-1].residual.toExponential(4)}</p>
    `;
    
    document.getElementById('house-solution').innerHTML = solutionHTML;
    
    // Tabla de iteraciones
    let iterationsHTML = `
        <h4>Progreso de Iteraciones</h4>
        <div style="overflow-x: auto;">
        <table class="iteration-table">
            <tr>
                <th>Iteración</th>
                <th>Residual</th>
                <th>w₀</th>
                <th>w₁</th>
                <th>w₂</th>
                <th>w₃</th>
            </tr>
    `;
    
    const showIterations = [0, Math.floor(result.iterations.length/2), result.iterations.length-1];
    showIterations.forEach(idx => {
        if (idx < result.iterations.length) {
            const iter = result.iterations[idx];
            iterationsHTML += `
                <tr>
                    <td>${iter.iteration}</td>
                    <td>${iter.residual.toExponential(4)}</td>
                    <td>${iter.x[0].toFixed(6)}</td>
                    <td>${iter.x[1].toFixed(6)}</td>
                    <td>${iter.x[2].toFixed(6)}</td>
                    <td>${iter.x[3].toFixed(6)}</td>
                </tr>
            `;
        }
    });
    
    iterationsHTML += `</table></div>`;
    document.getElementById('house-iterations').innerHTML = iterationsHTML;
    
    // Interpretación
    const precioBase = (solution[0] * 100000).toFixed(0);
    const valorM2 = (solution[1] * 100000).toFixed(0);
    const valorHab = (solution[2] * 100000).toFixed(0);
    const valorAntig = (solution[3] * 100000).toFixed(0);
    
    document.getElementById('house-interpretation').innerHTML = `
        <h4>Interpretación del Modelo de Precios</h4>
        <p><strong>Ecuación de predicción:</strong></p>
        <p>Precio = ${solution[0].toFixed(4)} + ${solution[1].toFixed(4)}×m² + ${solution[2].toFixed(4)}×hab + ${solution[3].toFixed(4)}×años</p>
        
        <p><strong>Análisis de coeficientes (en USD):</strong></p>
        <ul>
            <li><strong>Precio base:</strong> $${precioBase} - Valor base en el mercado</li>
            <li><strong>Metro cuadrado:</strong> $${valorM2} por m² adicional</li>
            <li><strong>Habitaciones:</strong> $${valorHab} por habitación adicional</li>
            <li><strong>Antigüedad:</strong> $${valorAntig} por año (¡efecto positivo!)</li>
        </ul>
        
        <p><strong>Ejemplo práctico:</strong> Una vivienda de 120m², 3 habitaciones y 15 años:</p>
        <p>Precio = ${solution[0].toFixed(4)} + ${solution[1].toFixed(4)}×120 + ${solution[2].toFixed(4)}×3 + ${solution[3].toFixed(4)}×15</p>
        <p>Precio estimado: $${((solution[0] + solution[1]*120 + solution[2]*3 + solution[3]*15) * 100000).toFixed(0)}</p>
    `;
}

// Función de comparativa (simplificada)
function runComparison() {
    alert('Ejecutando comparativa completa entre métodos CG y SOR...');
    // Implementación completa requeriría más desarrollo
}