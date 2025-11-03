// Método del Gradiente Conjugado
function conjugateGradient(A, b, maxIterations = 100, tolerance = 1e-6) {
    const n = b.length;
    let x = new Array(n).fill(0);
    let r = [...b];
    let p = [...r];
    let iterations = [];
    
    const rNormInitial = dotProduct(r, r);
    
    for (let k = 0; k < maxIterations; k++) {
        const Ap = matrixVectorMultiply(A, p);
        const alpha = dotProduct(r, r) / dotProduct(p, Ap);
        
        // Actualizar solución
        for (let i = 0; i < n; i++) {
            x[i] += alpha * p[i];
        }
        
        // Actualizar residuo
        const rNew = new Array(n);
        for (let i = 0; i < n; i++) {
            rNew[i] = r[i] - alpha * Ap[i];
        }
        
        const rNorm = dotProduct(rNew, rNew);
        const beta = rNorm / dotProduct(r, r);
        
        // Actualizar dirección
        for (let i = 0; i < n; i++) {
            p[i] = rNew[i] + beta * p[i];
        }
        
        r = rNew;
        
        iterations.push({
            iteration: k + 1,
            x: [...x],
            residual: Math.sqrt(rNorm),
            relativeResidual: Math.sqrt(rNorm / rNormInitial)
        });
        
        if (Math.sqrt(rNorm) < tolerance) {
            break;
        }
    }
    
    return { solution: x, iterations };
}