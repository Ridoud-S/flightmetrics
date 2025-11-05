import { Amplify } from 'aws-amplify';
import config from '../aws-exports'; // ← Gen 1 usa aws-exports.js

// Configurar Amplify con Gen 1
Amplify.configure(config);

export default Amplify;