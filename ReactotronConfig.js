import Reactotron from "reactotron-react-native";

// ReactotronConfig.js
 import { reactotronRedux } from 'reactotron-redux'


// then add it to the plugin list
Reactotron
 const reactotron = Reactotron
  .configure({ name: 'React Native Demo' })
 .use(reactotronRedux()) //  <- here i am!
  .connect() //Don't forget about me!
 export default reactotron // also: export me so I can be referenced by Redux store