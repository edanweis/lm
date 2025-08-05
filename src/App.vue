<template>
  <v-app>
    <v-content class="black">
      <router-view/>
    </v-content>
  </v-app>
</template>

<script>

export default {
  name: 'App',
  data: () => ({
    //
  }),
};
</script>

<style>
  
    html{
      overflow-x: hidden;

    }
</style>  