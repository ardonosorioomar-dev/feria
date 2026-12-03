package com.feria.util;

import java.security.MessageDigest;
import java.security.SecureRandom;
import java.util.Base64;
import javax.crypto.SecretKeyFactory;
import javax.crypto.spec.PBEKeySpec;

/**
 * Cifrado de contraseñas con PBKDF2 (incluido en Java, sin librerías extra).
 * Se guarda como:  pbkdf2$iteraciones$sal$hash
 */
public class Seguridad {

    private static final int ITERACIONES = 120_000;
    private static final String PREFIJO = "pbkdf2$";

    public static String cifrar(String contrasena) {
        byte[] sal = new byte[16];
        new SecureRandom().nextBytes(sal);
        byte[] hash = derivar(contrasena, sal, ITERACIONES);
        return PREFIJO + ITERACIONES + "$"
                + Base64.getEncoder().encodeToString(sal) + "$"
                + Base64.getEncoder().encodeToString(hash);
    }

    public static boolean verificar(String contrasena, String guardada) {
        if (guardada == null) return false;
        if (!guardada.startsWith(PREFIJO)) {
            // Usuarios antiguos del script (contraseña en texto plano)
            return guardada.equals(contrasena);
        }
        String[] p = guardada.split("\\$");
        if (p.length != 4) return false;
        int iteraciones = Integer.parseInt(p[1]);
        byte[] sal = Base64.getDecoder().decode(p[2]);
        byte[] esperado = Base64.getDecoder().decode(p[3]);
        return MessageDigest.isEqual(esperado, derivar(contrasena, sal, iteraciones));
    }

    /** true si la contraseña guardada todavía está en texto plano y conviene cifrarla. */
    public static boolean necesitaCifrado(String guardada) {
        return guardada != null && !guardada.startsWith(PREFIJO);
    }

    private static byte[] derivar(String contrasena, byte[] sal, int iteraciones) {
        try {
            PBEKeySpec spec = new PBEKeySpec(contrasena.toCharArray(), sal, iteraciones, 256);
            return SecretKeyFactory.getInstance("PBKDF2WithHmacSHA256").generateSecret(spec).getEncoded();
        } catch (Exception e) {
            throw new IllegalStateException("No se pudo cifrar la contraseña", e);
        }
    }
}
