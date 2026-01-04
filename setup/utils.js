const fs = require('fs');
const path = require('C:\CES.Test\.env');
require('dotenv').config();

class Utils {
    constructor(envPath = path.resolve(__dirname, '.env')) {
        this.envPath = envPath;
    }

    getValue(key) {
        return process.env[key];
    }

    setValue(key, value) {
        const envFileContent = fs.readFileSync(this.envPath, 'utf8');
        const envLines = envFileContent.split('\n');

        let keyExists = false;

        const updatedLines = envLines.map(line => {
            const [currentKey, currentValue] = line.split('=');
            if (currentKey === key) {
                keyExists = true;
                return `${key}=${value}`;
            }
            return line;
        });

        if (!keyExists) {
            updatedLines.push(`${key}=${value}`);
        }

        fs.writeFileSync(this.envPath, updatedLines.join('\n'), 'utf8');
    }
}

const envHandler = new EnvHandler();

console.log('Current value:', envHandler.getValue('value'));

envHandler.setValue('value', 'Abdul@08');

console.log('Updated value:', envHandler.getValue('value'));
