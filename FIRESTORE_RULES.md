# Firestore — notas de seguridad (no publicar reglas sin verificar)

## Estado y alcance

Este archivo documenta una propuesta de configuración. **No confirma cuáles son las reglas actualmente desplegadas en Firebase.** Las reglas activas deben revisarse directamente en Firebase Console antes de considerar seguro el panel.

## Advertencia importante sobre las reglas anteriores

La condición `request.auth != null` NO significa «solo Diego». Permite escribir a cualquier cuenta autenticada en Firebase. La explicación anterior de este archivo era incorrecta y no debe utilizarse como criterio de seguridad.

Además, los endpoints antiguos `POST /api/projects` y `POST /api/skills` no verificaban un Firebase ID token ni una autorización de administrador en el servidor. Se han retirado los métodos de escritura de esas rutas. El panel existente utiliza el SDK cliente y depende de las reglas activas de Firestore.

## Propuesta de regla para el propietario

Antes de aplicar, obtener el UID exacto de la cuenta administradora desde Firebase Authentication y reemplazar `REPLACE_WITH_ADMIN_UID`. No usar el email como única prueba de identidad ni dejar el marcador de posición en producción.

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function isAdmin() {
      return request.auth != null
        && request.auth.uid == "REPLACE_WITH_ADMIN_UID";
    }

    match /projects/{projectId} {
      allow read: if true;
      allow create, update, delete: if isAdmin();
    }

    match /skills/{skillId} {
      allow read: if true;
      allow create, update, delete: if isAdmin();
    }

    match /developer/{developerId} {
      allow read: if true;
      allow write: if isAdmin();
    }

    match /messages/{messageId} {
      allow create: if false;
      allow read, update, delete: if isAdmin();
    }

    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

La regla de mensajes se mantiene cerrada porque todavía no existe un formulario de contacto implementado con validación y protección antiabuso. Si se añade, diseñar una regla específica con validación de campos, tamaño, frecuencia y tratamiento de datos.

## Acceso a la interfaz administrativa

La interfaz también comprueba `NEXT_PUBLIC_ADMIN_EMAIL` y solo muestra el panel a la cuenta cuyo email coincida. Si la variable no está configurada, el panel queda bloqueado. Esta comprobación de cliente es una capa de UX, no sustituye las reglas de Firestore: el UID administrador debe quedar restringido en reglas activas.

## Checklist antes de publicar reglas

1. Confirmar el proyecto Firebase correcto.
2. Obtener y revisar el UID del administrador autorizado.
3. Revisar todas las colecciones utilizadas y sus permisos.
4. Probar lectura anónima de contenido público.
5. Probar escritura con sesión anónima: debe fallar.
6. Probar escritura con una cuenta Firebase cualquiera que no sea administradora: debe fallar.
7. Probar CRUD con el UID administrador: debe funcionar.
8. Probar que documentos de colecciones no contempladas quedan denegados.
9. Publicar solo después de ejecutar pruebas en un entorno de prueba y guardar evidencia.

**No se ha cambiado ninguna regla en Firebase Console desde este trabajo.**
