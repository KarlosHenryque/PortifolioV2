// Pós-processamento leve; só carregado no modo de alta qualidade.
import { Bloom, EffectComposer } from '@react-three/postprocessing'

export default function Effects() {
  return (
    <EffectComposer multisampling={0}>
      <Bloom mipmapBlur intensity={0.8} luminanceThreshold={0.85} luminanceSmoothing={0.2} />
    </EffectComposer>
  )
}
