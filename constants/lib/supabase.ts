// lib/supabase.ts

import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';

// Cole aqui a URL e a Chave de API que você pegou no painel do Supabase
const supabaseUrl = 'https://qtncxckfsmigsoownlur.supabase.co';
const supabaseAnonKey = 'sb_publishable_j7YGAnGI5YMHLN26mHVI2w_-WKXrP-2';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);