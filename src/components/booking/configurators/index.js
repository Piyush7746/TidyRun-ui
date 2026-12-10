import { HouseConfigurator } from './HouseConfigurator';
import { CarConfigurator } from './CarConfigurator';
import { JunkConfigurator } from './JunkConfigurator';

// Service category → its configurator (step 1 of the booking flow).
export const CONFIGURATORS = { house: HouseConfigurator, car: CarConfigurator, junk: JunkConfigurator };
