// Detectado uma vez no carregamento; suficiente para um site de página única.
const mq = (q: string) => typeof window !== 'undefined' && window.matchMedia(q).matches

export const reducedMotion = mq('(prefers-reduced-motion: reduce)')
export const finePointer = mq('(hover: hover) and (pointer: fine)')

const nav = typeof navigator !== 'undefined' ? navigator : undefined
const memory = (nav as Navigator & { deviceMemory?: number })?.deviceMemory ?? 8

// Celular ou máquina modesta: cena simplificada (menos partículas, sem transmissão/bloom)
export const lowPower =
  !finePointer || (nav?.hardwareConcurrency ?? 8) <= 4 || memory <= 4 || mq('(max-width: 767px)')

// WebGL com aceleração de GPU. Renderizadores por software (SwiftShader, llvmpipe) travam a página
// com a cena 3D, então nesses casos ficamos com o fundo em CSS.
export const gpu3D = (() => {
  try {
    const gl = document.createElement('canvas').getContext('webgl2')
    if (!gl) return false
    const info = gl.getExtension('WEBGL_debug_renderer_info')
    const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : ''
    gl.getExtension('WEBGL_lose_context')?.loseContext()
    return !/swiftshader|llvmpipe|software|basic render/i.test(renderer)
  } catch {
    return false
  }
})()
