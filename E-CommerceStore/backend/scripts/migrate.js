import {Umzug, SequelizeStorage} from 'umzug';
import { sequelize } from '../config/database.js'


const umzug = new Umzug({
    migrations: { glob : 'migrations/*.js'},
    context : sequelize.getQueryInterface(),
    storage : new SequelizeStorage({ sequelize }),
    logger : console,
});

async function runMigrations(){
    try {
        await sequelize.authenticate()
        console.log('--------------------DB Connected--------------');

        await umzug.up();
        // for running multiple m,igrations.. 
        // umzug.up({migrations : ['migration1.js', 'migration2.js']});
        //similarly fr await umzug.down()...
        
        process.exit(0);

    } catch (error) {
        console.log('Migration failed..', error);
        process.exit(1);
    }
}

runMigrations();