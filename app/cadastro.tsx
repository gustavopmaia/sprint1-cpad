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
  ScrollView,
} from 'react-native';
import { router } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '@/src/theme/colors';
import { useAuth } from '@/src/context/AuthContext';
import PrimaryButton from '@/src/components/PrimaryButton';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface Erros {
  nome?: string;
  email?: string;
  senha?: string;
  confirmarSenha?: string;
}

export default function CadastroScreen() {
  const { cadastrar } = useAuth();
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [erros, setErros] = useState<Erros>({});
  const [loading, setLoading] = useState(false);

  const limparErro = (campo: keyof Erros) =>
    setErros(e => ({ ...e, [campo]: undefined }));

  const validar = (): boolean => {
    const next: Erros = {};
    if (!nome.trim()) next.nome = 'Nome obrigatório.';
    if (!email.trim()) {
      next.email = 'E-mail obrigatório.';
    } else if (!EMAIL_REGEX.test(email.trim())) {
      next.email = 'Informe um e-mail válido.';
    }
    if (!senha) {
      next.senha = 'Senha obrigatória.';
    } else if (senha.length < 6) {
      next.senha = 'Mínimo 6 caracteres.';
    }
    if (!confirmarSenha) {
      next.confirmarSenha = 'Confirmação obrigatória.';
    } else if (confirmarSenha !== senha) {
      next.confirmarSenha = 'As senhas não coincidem.';
    }
    setErros(next);
    return Object.keys(next).length === 0;
  };

  const criarConta = () => {
    if (!validar()) return;
    setLoading(true);
    const resultado = cadastrar(nome.trim(), email.trim(), senha);
    setLoading(false);
    if (!resultado.ok) {
      setErros(e => ({ ...e, email: resultado.erro }));
      return;
    }
    router.replace('/');
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <KeyboardAvoidingView
        style={styles.tela}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView contentContainerStyle={styles.conteudo} keyboardShouldPersistTaps="handled">
          <View style={styles.logo}>
            <View style={styles.logoIcone}>
              <MaterialCommunityIcons name="content-cut" size={36} color={Colors.textLight} />
            </View>
            <Text style={styles.nomeApp}>Cultiva</Text>
            <Text style={styles.subtitulo}>Criar conta</Text>
          </View>

          <View style={styles.formulario}>
            <View style={styles.campo}>
              <Text style={styles.label}>Nome completo</Text>
              <TextInput
                style={[styles.input, erros.nome && styles.inputErro]}
                value={nome}
                onChangeText={v => { setNome(v); limparErro('nome'); }}
                placeholder="Seu nome"
                placeholderTextColor={Colors.label}
                autoCapitalize="words"
              />
              {erros.nome && <Text style={styles.textoErro}>{erros.nome}</Text>}
            </View>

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
                placeholder="Mínimo 6 caracteres"
                placeholderTextColor={Colors.label}
                secureTextEntry
              />
              {erros.senha && <Text style={styles.textoErro}>{erros.senha}</Text>}
            </View>

            <View style={styles.campo}>
              <Text style={styles.label}>Confirmar senha</Text>
              <TextInput
                style={[styles.input, erros.confirmarSenha && styles.inputErro]}
                value={confirmarSenha}
                onChangeText={v => { setConfirmarSenha(v); limparErro('confirmarSenha'); }}
                placeholder="Repita a senha"
                placeholderTextColor={Colors.label}
                secureTextEntry
              />
              {erros.confirmarSenha && <Text style={styles.textoErro}>{erros.confirmarSenha}</Text>}
            </View>

            <PrimaryButton
              label={loading ? 'Cadastrando...' : 'Criar conta'}
              onPress={criarConta}
              disabled={loading}
              style={styles.botao}
            />

            <TouchableOpacity onPress={() => router.back()} style={styles.linkLogin}>
              <Text style={styles.linkLoginTexto}>Já tenho conta</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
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
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 32,
    paddingVertical: 48,
  },
  logo: {
    alignItems: 'center',
    marginBottom: 36,
  },
  logoIcone: {
    width: 72,
    height: 72,
    borderRadius: 20,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    shadowColor: Colors.primaryDark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  nomeApp: {
    fontSize: 24,
    fontWeight: '800',
    color: Colors.text,
    letterSpacing: -0.5,
  },
  subtitulo: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 4,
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
  linkLogin: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  linkLoginTexto: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '600',
  },
});
