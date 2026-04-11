import { createTheme, MantineColorsTuple } from '@mantine/core';

// Mapeamos as suas 5 variantes para os 10 slots do Mantine
const primaryPaleta: MantineColorsTuple = [
  '#d9f9ee', '#b3f2dd', '#8df0cc', '#66e0b7', '#40d6a2', 
  '#1acc8d', 'var(--primary-base)', '#00a36d', '#007a52', '#005237'
];

export const theme = createTheme({
  primaryColor: 'brand',
  colors: {
    brand: primaryPaleta,
    // Você pode repetir o processo para 'secondary' e 'accent' se desejar
  },
  // Ajustando componentes para usarem seus BGs por padrão
  components: {
    Paper: {
      defaultProps: { bg: 'var(--bg-lv2)' }
    },
    Card: {
      defaultProps: { bg: 'var(--bg-lv2)', withBorder: true }
    }
  }
});