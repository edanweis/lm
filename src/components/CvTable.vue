<template>
  <div>
  <p class="title">Exhibitions</p>
	<v-simple-table dense dark class="table-background">	
	  <template v-slot:default>
	    <tbody>
	      <tr v-for="e in exhibitions">
	        <td>{{ e.date }}</td>
	        <td>{{ e.description }}</td>
	      </tr>
	    </tbody>
	  </template>
	</v-simple-table>
  <p class="title pt-10">Commissions</p>
  <v-simple-table dense dark class="table-background"> 
    <template v-slot:default>
      <tbody>
        <tr v-for="e in commissions">
          <td>{{ e.date }}</td>
          <td>{{ e.description }}</td>
        </tr>
      </tbody>
    </template>
  </v-simple-table>

  </div>
</template>

<script>
import Vuex from 'vuex'

export default {

  name: 'cvTable',
  props: [''],
  components: {},
  data () {
    return {
    	exhibitions: [
    	{date: "2002", "description": "Solo exhibition Trades Hall Building. Melb. Greetings From Australia."},
    	{date: "2002", "description": "Helen Gory Gallery."},
    	{date: "1996", "description": "Graphis Art  Gallery.     Syd."},
    	{date: "1994", "description": "Kirkaldy Davis Gallery.  Melb."},
    	{date: "1994", "description": "Graphis Art Gallery.       Syd."},
    	{date: "1993", "description": "Kirkaldy Davis Gallery.  Melb."},
    	{date: "1992", "description": "Lauraine Diggins  Gallery.   joint exhib."},
    	{date: "1991", "description": "Lauraine Diggins  Gallery        joint exhib."},
    	{date: "1991", "description": "Lauraine Diggins  Gallery.     joint exhib."},
    	{date: "1990", "description": "Lauraine Diggins  Gallery.  joint exhib."},
    	{date: "1989", "description": "Lauraine Diggins  Gallery."},
    	{date: "1989", "description": "Devise Gallery South Melb."},
    	{date: "1988", "description": "Devise Gallery South Melb."},
    	{date: "1987", "description": "Devise Gallery South Melb."},
    	{date: "1985", "description": "Devise Gallery South Melb."},
    	{date: "1984", "description": "Devise Gallery South Melb."},
    	{date: "1983", "description": "Devise Gallery South Melb."},
    	{date: "1982", "description": "Devise Gallery South Melb"},
    	{date: "1980", "description": "Devise Gallery South Melb."}
    	],
    	commissions: [{date: "2015", description: "The Alfred Hospital. Melbourne. painting.  Black Saturday. H. 2.m. by 1.m."},
    	{date: "2003", description: "Rainbow Serpent Festival. Large Bird with lasers and Strobe lights."},
    	{date: "2001", description: "Paul Thai.           Shanghai. Jade Sculpture. Silver Bowl. Paintings."},
    	{date: "2000", description: "Synagog. Marriage r Brighton.      Copper doors w. Bronze handles."},
    	{date: "1999", description:  "G.and C. Uitsmeyer.   Paintings and Sculpture."},
    	{date: "1999", description:  "Boardroom. Ch. 9 Melbourne.Marble Sculpture."},
    	{date: "1999", description:  "Boardroom Ch. 9. Sydney. Marble Sculpture."},
    	{date: "1998", description:  "Foyer Channel 9. Sydney.   Marble  Sculpture."},
    	{date: "1998", description: "Belinda Syme.    Sculpture,   Silver and Gold Jug."},
    	{date: "1998", description: "Freda Castan.    Stone and glass  Sculpture."},
    	{date: "1997", description: "Steve Vizard Collection. Marble Sculpture."},
    	{date: "1997", description: "Foyer. St Vincents Hospital Microsurgery Dept. Chert Sculpture."},
    	{date: "1997", description: "Mizuno  Osaka.  Large  indoor  Installation."},
    	{date: "1996", description: "Mizuno. Osaka.   Indoor Mural. 8.m. by 80.m."},
    	{date: "1996", description: "Private apartment.        St Kilda rd.  Mural."},
    	{date: "1997", description: "Sarah and Baillue  Myer , Garden planters."},
    	{date: "1997", description: "Rodney and Anne Smorgan. stone and glass sculpture."},
    	{date: "1997", description: "Rodney and Anne Smorgon.    Bronze Sculpture."},
    	{date: "1995", description: "Cranbourne Civic Centre.    Mural."},
    	{date: "1995", description: "Indoor Sports Centre   Port Melbourne. 9 large Murals."},
    	{date: "1994", description: "Rodney and Anne Smorgon.  Sculpture."},
    	{date: "1994", description: "Attorney Generals dept. N.S.W.   Foyer  Sculpture."},
    	{date: "1993", description: "G.M.H. outlet Cheltenham.  Mural. 340 sq. M."},
    	{date: "1993", description: "Tullamarine Sports Centre.  240.sq.m.  Mural."},
    	{date: "1991", description: "Peter Rowland.   Marble Sculpture."},
    	{date: "1990", description: "Dr. W.A.  St Clair.    Paintings, Sculpture. Silverware."},
    	{date: "1987", description: "Martin Hogan  Collins St. Melb.   Sculpture. stone and glass."},
    	{date: "1983", description: "Red Eagle Hotel. Melb. Sculpture . Design Furniture. sculpture."},
    	{date: "1962", description: "Cafe Neon  Melb.   Sculpture."},
    	{date: "1982", description: "Prudence Sheil       Silerware."},
    	{date: "1982", description: "Natalie Herman.  Athens.       Furniture. Sculpture."},
    	{date: "1982", description: "Chrystine Tyshing. Calif.    Sculpture . Drawings . Jewellery."},
    	{date: "1986", description: "Father Bob McGuire.  South Melbourne, Mural."},
    	{date: "1986", description: "John and Jean Altman.   9.m. wooden Sculpture."},
    	{date: "1984", description: "David and Sandra Bardos. Stone and glass Sculpture."},
    	{date: "1984", description: "Volkswagon. Australia. Wallace Meeking. presentation. Silver Bowl."},
    	{date: "1980", description: "Martin Hogan .  Collins st.  stone and glass sculpture. Jade Bowl."},
    	{date: "1980", description: "Joe  Camilleri.    Sculpture. Mural."},
    	{date: "1980", description: "Phillip Sargeant.  Silverware funiture."}]
    }
  },
  mounted(){

  },
  created(){

  },
  computed:{

  },
  watch:{

  },
  methods:{
  },
  beforeDestroy(){
  
  }
}
</script>

<style>

.table-background{
  background-color: #171612 !important;
}

td{
  border-bottom: none !important;
}
.wrapper{
  
}

</style>