// Malla del túnel: 400×200 celdas, cuerda de 48 celdas (las paredes quedan lejos), aire a 0,1 (unidades de malla).
// Re = u0·cuerda/ν ≈ 2.400, estable gracias al modelo LES de Smagorinsky
export const GRID = { nx: 400, ny: 200, chord: 48, u0: 0.1, nu: 0.002 };
