import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  TouchableOpacity,
} from 'react-native';
import { router } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '@/src/theme/colors';
import { useAuth } from '@/src/context/AuthContext';
import PrimaryButton from '@/src/components/PrimaryButton';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface Erros {
  email?: string;
  senha?: string;
}

export default function LoginScreen() {
  const { entrar } = useAuth();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erros, setErros] = useState<Erros>({});
  const [erroLogin, setErroLogin] = useState('');
  const [loading, setLoading] = useState(false);

  const limparErro = (campo: keyof Erros) =>
    setErros(e => ({ ...e, [campo]: undefined }));

  const validar = (): boolean => {
    const next: Erros = {};
    if (!email.trim()) {
      next.email = 'E-mail obrigatório.';
    } else if (!EMAIL_REGEX.test(email.trim())) {
      next.email = 'Informe um e-mail válido.';
    }
    if (!senha) {
      next.senha = 'Senha obrigatória.';
    }
    setErros(next);
    return Object.keys(next).length === 0;
  };

  const entrarNoApp = () => {
    setErroLogin('');
    if (!validar()) return;
    setLoading(true);
    const resultado = entrar(email.trim(), senha);
    setLoading(false);
    if (!resultado.ok) {
      setErroLogin(resultado.erro ?? 'Não foi possível entrar.');
      return;
    }
    router.replace('/(tabs)');
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <KeyboardAvoidingView
        style={styles.tela}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.conteudo}>
          <View style={styles.logo}>
            <View style={styles.logoIcone}>
              <MaterialCommunityIcons name="content-cut" size={40} color={Colors.textLight} />
            </View>
            <Text style={styles.nomeApp}>Cultiva</Text>
          </View>

          <View style={styles.formulario}>
            <View style={styles.campo}>
              <Text style={styles.label}>E-mail</Text>
              <TextInput
                style={[styles.input, erros.email && styles.inputErro]}
                value={email}
                onChangeText={v => { setEmail(v); limparErro('email'); }}
                placeholder="email@exemplo.com"
                placeholderTextColor={Colors.label}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
              {erros.email && <Text style={styles.textoErro}>{erros.email}</Text>}
            </View>

            <View style={styles.campo}>
              <Text style={styles.label}>Senha</Text>
              <TextInput
                style={[styles.input, erros.senha && styles.inputErro]}
                value={senha}
                onChangeText={v => { setSenha(v); limparErro('senha'); }}
                placeholder="••••••••"
                placeholderTextColor={Colors.label}
                secureTextEntry
              />
              {erros.senha && <Text style={styles.textoErro}>{erros.senha}</Text>}
            </View>

            <PrimaryButton
              label={loading ? 'Entrando...' : 'Entrar'}
              onPress={entrarNoApp}
              disabled={loading}
              style={styles.botao}
            />

            {erroLogin ? <Text style={styles.textoErro}>{erroLogin}</Text> : null}

            <TouchableOpacity onPress={() => router.push('/cadastro')} style={styles.linkCadastro}>
              <Text style={styles.linkCadastroTexto}>Criar conta</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  conteudo: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 32,
    paddingBottom: 40,
  },
  logo: {
    alignItems: 'center',
    marginBottom: 48,
  },
  logoIcone: {
    width: 84,
    height: 84,
    borderRadius: 22,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
    shadowColor: Colors.primaryDark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  nomeApp: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.text,
    letterSpacing: -0.5,
  },
  formulario: {
    gap: 14,
  },
  campo: {
    gap: 6,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginLeft: 2,
  },
  input: {
    backgroundColor: Colors.card,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.inputBorder,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    color: Colors.text,
  },
  inputErro: {
    borderColor: Colors.critical,
    borderWidth: 1.5,
  },
  textoErro: {
    fontSize: 12,
    color: Colors.critical,
    marginLeft: 2,
  },
  botao: {
    marginTop: 6,
  },
  linkCadastro: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  linkCadastroTexto: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '600',
  },
});
