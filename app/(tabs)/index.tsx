import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Image } from 'expo-image';
import { StyleSheet } from 'react-native';

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/minha-foto.jpg')} // coloque sua foto aqui
          style={styles.headerImage}
          // resizeMode="contain" // <- aqui, "contain" mantém toda a imagem visível
        />
      }>
      {/* Título e saudação */}
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Oi, eu sou o Igor!</ThemedText>
        <HelloWave />
      </ThemedView>

      {/* Informações básicas */}
      <ThemedView style={styles.infoContainer}>
        <ThemedText type="subtitle">Estudante de Ciência da Computação</ThemedText>
        <ThemedText type="subtitle">Entusiasta de tecnologia</ThemedText>
        <ThemedText type="subtitle">E tenho 20 anos</ThemedText>
      </ThemedView>

      {/* Descrição */}
      <ThemedView style={styles.descriptionContainer}>
        <ThemedText>
          Sou apaixonado por desenvolvimento de apps, viagens e criar projetos que ajudam pessoas. 
          Este app é meu espaço para compartilhar um pouco sobre mim e minhas experiências.
        </ThemedText>
      </ThemedView>

      
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    width: '100%',
    height: '150%',
    position: 'absolute',
    bottom: 0,
    left: 0,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 20, // para o texto não ficar em cima da imagem
    paddingHorizontal: 16,
  },
  infoContainer: {
    marginTop: 16,
    paddingHorizontal: 16,
    gap: 4,
  },
  descriptionContainer: {
    marginTop: 16,
    paddingHorizontal: 16,
    marginBottom: 32,
  },
  stepContainer: {
    marginTop: 16,
    paddingHorizontal: 16,
  },
});
