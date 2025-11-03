// Resolución para problema de invernadero
function solveGreenhouse(method) {
    const A = getMatrixInputs('temp-matrix', 5);
    const b = getVectorInputs('temp-vector');
    
    let result;
    if (method === 'cg') {
        document.getElementById('temp-sor-params').style.display = 'none';
        result = conjugateGradient(A, b);
    } else {
        document.getElementById('temp-sor-params').style.display = 'grid';
        const omega = parseFloat(document.getElementById('temp-omega').value);
        const tolerance = parseFloat(document.getElementById('temp-tolerance').value);
        result = SOR(A, b, omega, 100, tolerance);
    }
    
    displayGreenhouseResults(result, method);
}

function displayGreenhouseResults(result, method) {
    const solution = result.solution;
    const expected = [1.842105263, 0.526315789, 0.263157895, 0.526315789, 1.842105263];
    
    let solutionHTML = `
        <table class="solution-table">
            <tr>
                <th>Punto de Control</th>
                <th>Ubicación</th>
                <th>Temperatura Calculada (°C)</th>
                <th>Temperatura Esperada (°C)</th>
                <th>Diferencia</th>
            </tr>
            <tr>
                <td>1</td>
                <td>Esquina superior izquierda</td>
                <td>${solution[0].toFixed(6)}</td>
                <td>${expected[0].toFixed(6)}</td>
                <td>${Math.abs(solution[0] - expected[0]).toFixed(6)}</td>
            </tr>
            <tr>
                <td>2</td>
                <td>Borde superior central</td>
                <td>${solution[1].toFixed(6)}</td>
                <td>${expected[1].toFixed(6)}</td>
                <td>${Math.abs(solution[1] - expected[1]).toFixed(6)}</td>
            </tr>
            <tr>
                <td>3</td>
                <td>Centro del invernadero</td>
                <td>${solution[2].toFixed(6)}</td>
                <td>${expected[2].toFixed(6)}</td>
                <td>${Math.abs(solution[2] - expected[2]).toFixed(6)}</td>
            </tr>
            <tr>
                <td>4</td>
                <td>Borde inferior central</td>
                <td>${solution[3].toFixed(6)}</td>
                <td>${expected[3].toFixed(6)}</td>
                <td>${Math.abs(solution[3] - expected[3]).toFixed(6)}</td>
            </tr>
            <tr>
                <td>5</td>
                <td>Esquina inferior derecha</td>
                <td>${solution[4].toFixed(6)}</td>
                <td>${expected[4].toFixed(6)}</td>
                <td>${Math.abs(solution[4] - expected[4]).toFixed(6)}</td>
            </tr>
        </table>
        <p><strong>Método utilizado:</strong> ${method.toUpperCase()}</p>
        <p><strong>Iteraciones realizadas:</strong> ${result.iterations.length}</p>
        <p><strong>Residual final:</strong> ${result.iterations[result.iterations.length-1].residual.toExponential(4)}</p>
    `;
    
    document.getElementById('temp-solution').innerHTML = solutionHTML;
    
    // Tabla de iteraciones
    let iterationsHTML = `
        <h4>Progreso de Iteraciones</h4>
        <div style="overflow-x: auto;">
        <table class="iteration-table">
            <tr>
                <th>Iteración</th>
                <th>Residual</th>
                <th>x₁</th>
                <th>x₂</th>
                <th>x₃</th>
                <th>x₄</th>
                <th>x₅</th>
            </tr>
    `;
    
    // Mostrar algunas iteraciones representativas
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
                    <td>${iter.x[4].toFixed(6)}</td>
                </tr>
            `;
        }
    });
    
    iterationsHTML += `</table></div>`;
    document.getElementById('temp-iterations').innerHTML = iterationsHTML;
    
    // Interpretación
    document.getElementById('temp-interpretation').innerHTML = `
        <h4>Interpretación para Control de Climatización</h4>
        <p>Las temperaturas calculadas muestran una distribución simétrica desde las esquinas calientes (≈1.84°C) hacia el centro más frío (≈0.26°C).</p>
        <p><strong>Recomendaciones para el ingeniero:</strong></p>
        <ul>
            <li>El punto central (x₃) requiere mayor calefacción para mantener temperaturas óptimas</li>
            <li>Las esquinas mantienen mejor la temperatura debido a su proximidad a las fuentes de calor</li>
            <li>Considerar redistribuir las fuentes de calor para homogenizar la temperatura</li>
        </ul>
    `;
}