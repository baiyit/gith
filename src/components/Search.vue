<template>
  <div>
    <section class="jumbotron">
      <h3 class="jumbotron-heading">Search Github Users</h3>
      <div>
        <input
          type="text"
          placeholder="enter the name you search"
          v-model="keyWord"
        />&nbsp;
        <button @click="searchkeyWord">Search</button>
      </div>
    </section>
  </div>
</template>

<script>
import axios from 'axios';
export default {
  name: "Search",
  data() {
    return {
        keyWord:''
    }
  },
  methods:{
    searchkeyWord(){
      //更新前
      this.$bus.$emit('updateData',{isWelcome:false,isLoading:true,users:[],errMsg:''})
        axios.get(`https://api.github.com/search/users?q=${this.keyWord}`).then(
            res=>{
              //更新后
                this.$bus.$emit('updateData',{isLoading:false,users:res.data.items,errMsg:''})
            },
            error=>{
                this.$bus.$emit('updateData',{isLoading:false,users:[],errMsg:error.message})
            }
        )
    }
  }
};
</script>

<style>
</style>