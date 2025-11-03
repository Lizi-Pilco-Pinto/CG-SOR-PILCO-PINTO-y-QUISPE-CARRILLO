// Método de Sobrerrelajación Sucesiva (SOR)
function SOR(A, b, omega = 1.2, maxIterations = 100, tolerance = 1e-6) {
    const n = b.length;
    let x = new Array(n).fill(0);
    let iterations = [];
    
    for (let k = 0; k < maxIterations; k++) {
        let maxError = 0;
        let xNew = [...x];
        
        for (let i = 0; i < n; i++) {
            let sigma = 0;
            for (let j = 0; j < n; j++) {
                if (j !== i) {
                    sigma += A[i][j] * xNew[j];
                }
            }
            
            const newVal = (1 - omega) * xNew[i] + (omega / A[i][i]) * (b[i] - sigma);
            maxError = Math.max(maxError, Math.abs(newVal - xNew[i]));
            xNew[i] = newVal;
        }
        
        x = xNew;
        const residual = computeResidual(A, b, x);
        
        iterations.push({
            iteration: k + 1,
            x: [...x],
            residual: residual,
            maxError: maxError
        });
        
        if (maxError < tolerance) {
            break;
        }
    }
    
    return { solution: x, iterations };
}