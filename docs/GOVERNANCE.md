# GOVERNANCE: Protocolos Operativos

- **Naming:** camelCase para variables JS, kebab-case para IDs de DOM.
- **Persistencia:** Cada cambio en el estado de la aplicación debe sincronizarse inmediatamente con la clave `komorebi_db` en LocalStorage.
- **Testing:** Todo nuevo componente en `/src` debe incluir su archivo de prueba correspondiente en `/src/tests` usando el Micro-Framework interno.
