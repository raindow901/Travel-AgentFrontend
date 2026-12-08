<template>
  <div id="app">
    <Header v-if="$route.meta.requiresHeader"/>
 <router-view></router-view>
    <Footer v-if="$route.meta.requiresFooter"/>
  </div>
</template>

<script>
import HelloWorld from './components/HelloWorld.vue'
import Footer from '@/components/Footer.vue'
import Header from '@/components/Header.vue'



export default {
  name: 'app',
  components: {
    HelloWorld,
    Header,
    Footer
  }
}
</script>

<style>
#app {
  font-family: 'Avenir', Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
</style>
