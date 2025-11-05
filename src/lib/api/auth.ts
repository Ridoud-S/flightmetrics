// src/lib/api/auth.ts
import { 
  signIn, 
  signUp, 
  confirmSignUp, 
  resetPassword,
  confirmResetPassword,
  getCurrentUser,
  fetchAuthSession,
  signOut as amplifySignOut
} from 'aws-amplify/auth';

export interface AuthResponse {
  success: boolean;
  error?: string;
  needsConfirmation?: boolean;
  isSignedIn?: boolean;
}

export async function loginUser(email: string, password: string): Promise<AuthResponse> {
  try {
    const { isSignedIn, nextStep } = await signIn({ 
      username: email, 
      password 
    });

    // Si requiere confirmación
    if (nextStep.signInStep === 'CONFIRM_SIGN_UP') {
      return { 
        success: false, 
        needsConfirmation: true,
        error: 'Debes confirmar tu cuenta antes de iniciar sesión'
      };
    }

    return { success: true, isSignedIn };
  } catch (error: any) {
    console.error('Error en login:', error);
    
    // Manejar errores específicos
    if (error.name === 'UserNotConfirmedException') {
      return {
        success: false,
        needsConfirmation: true,
        error: 'Debes confirmar tu cuenta antes de iniciar sesión'
      };
    }
    
    return { 
      success: false, 
      error: error.message || 'Error al iniciar sesión' 
    };
  }
}

export async function registerUser(email: string, password: string): Promise<AuthResponse> {
  try {
    const { isSignUpComplete, nextStep } = await signUp({
      username: email,
      password,
      options: {
        userAttributes: { email },
        autoSignIn: true
      }
    });

    // Si requiere confirmación por email
    if (nextStep.signUpStep === 'CONFIRM_SIGN_UP') {
      return { 
        success: true, 
        needsConfirmation: true 
      };
    }

    // Si el registro se completó automáticamente
    if (isSignUpComplete) {
      return { 
        success: true, 
        needsConfirmation: false 
      };
    }

    return { success: true, needsConfirmation: true };
  } catch (error: any) {
    console.error('Error en registro:', error);
    
    // Manejar errores específicos
    if (error.name === 'UsernameExistsException') {
      return {
        success: false,
        error: 'Este email ya está registrado'
      };
    }
    
    return { 
      success: false, 
      error: error.message || 'Error al registrarse' 
    };
  }
}

export async function confirmUser(email: string, code: string): Promise<AuthResponse> {
  try {
    await confirmSignUp({ 
      username: email, 
      confirmationCode: code 
    });
    
    return { success: true };
  } catch (error: any) {
    console.error('Error en confirmación:', error);
    
    // Manejar errores específicos
    if (error.name === 'CodeMismatchException') {
      return {
        success: false,
        error: 'Código incorrecto'
      };
    }
    
    if (error.name === 'ExpiredCodeException') {
      return {
        success: false,
        error: 'El código ha expirado'
      };
    }
    
    return { 
      success: false, 
      error: error.message || 'Error al confirmar código' 
    };
  }
}

export async function requestPasswordReset(email: string): Promise<AuthResponse> {
  try {
    await resetPassword({ username: email });
    return { success: true };
  } catch (error: any) {
    console.error('Error al solicitar reset:', error);
    return { 
      success: false, 
      error: error.message || 'Error al solicitar restablecimiento' 
    };
  }
}

export async function confirmPasswordReset(
  email: string, 
  code: string, 
  newPassword: string
): Promise<AuthResponse> {
  try {
    await confirmResetPassword({
      username: email,
      confirmationCode: code,
      newPassword
    });
    return { success: true };
  } catch (error: any) {
    console.error('Error al confirmar reset:', error);
    return { 
      success: false, 
      error: error.message || 'Error al restablecer contraseña' 
    };
  }
}

export async function checkAuthStatus() {
  try {
    const session = await fetchAuthSession();
    if (!session.tokens) {
      return { isAuthenticated: false };
    }

    const user = await getCurrentUser();
    return {
      isAuthenticated: true,
      user: {
        userId: user.userId,
        email: user.signInDetails?.loginId || '',
      }
    };
  } catch (error) {
    return { isAuthenticated: false };
  }
}

export async function signOut() {
  try {
    await amplifySignOut();
    return { success: true };
  } catch (error: any) {
    console.error('Error al cerrar sesión:', error);
    return { 
      success: false, 
      error: error.message || 'Error al cerrar sesión' 
    };
  }
}