document.addEventListener('alpine:init', () => {
    Alpine.data('products', () => ({
        items: [
            { id: 1, name: 'Bali Tas Ratan', img:'1.jpg', price: 200000 },
            { id: 2, name: 'Dream Catcher', img:'2.jpg', price: 150000 },
            { id: 3, name: 'Kaos Barong', img:'3.jpg', price: 80000 },
            { id: 4, name: 'Bali Tas Rotan Motif Biasa', img:'4.jpg', price: 175000 },
            { id: 5, name: 'Bali Tas Rotan Motif Bunga', img:'5.jpg', price: 250000 },
           
 ],
    }));



    Alpine.store('cart', {
        items: [],
        total: 0,
        quantity: 0,
        add(newItem) {
            // cek apakah ada brg yg sama di cart

            const cartItem = this.items.find((item) => item.id === newItem.id);
            

            // jika belum ada / cart masi kosonk
            if(!cartItem) {
                this.items.push({...newItem, quantity: 1, total: newItem.price});
                this.quantity++;
                this.total += newItem.price;
            } else {
                // jika brg sdh ada, cek apakah barang beda atau sama dengan yang ada di cart
                this.items = this.items.map((item) => {
                // jika barang berbeda
                    if(item.id !== newItem.id) {
                        return item;
                    } else {
                // jika barang sdh ada, tambah quantity dan totalny
                    item.quantity++;
                    item.total = item.price * item.quantity;
                    this.quantity++;
                    this.total += item.price;
                    return item;
                    }
                });
            }
        },
        remove(id) {
            // ambil item yang mau diremove berdasarkan id nya
            const cartItem = this.items.find((item) => item.id === id);

            // jika item lbih dari 1
            if(cartItem.quantity > 1) {
                // telusuri 1 1
                this.items = this.items.map((item) => {
                    // jika bukan barang yang diklik
                    if(item.id !== id) {
                        return item;
                    } else {
                        item.quantity--;
                        item.total = item.price*item.quantity;
                        this.quantity--;
                        this.total -= item.price;
                        return item;
                    }
                });
            } else if (cartItem.quantity === 1) {
                // jika item sisa 1
                this.items = this.items.filter((item) => item.id !== id);
                this.quantity--;
                this.total -= cartItem.price;
            }
        },
    });
});

// konversi ke Rupiah
const rupiah= (number) => {
    return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR', 
    minimumFractionDigits: 0,
    }).format(number);
};

 