// app/admin.tsx

import { useState, useEffect } from 'react';
import {
  View, Text, TextInput, Button, FlatList, StyleSheet, Alert,
  ScrollView, ActivityIndicator,
} from 'react-native';
import { supabase } from '../constants/lib/supabase';
import { Product } from '../app/vitrine'; // Reutilizamos o tipo 'Product'

export default function AdminScreen() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // Estados para o formulário
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('id', { ascending: true });

    if (error) Alert.alert('Erro', 'Falha ao buscar produtos.');
    else setProducts(data || []);
    setLoading(false);
  };

  const handleAddOrUpdateProduct = async () => {
    if (!title || !price || !image) {
      Alert.alert('Atenção', 'Título, Preço e URL da Imagem são obrigatórios.');
      return;
    }

    const productData = {
      title,
      price: parseFloat(price),
      description,
      image,
    };

    if (selectedProductId) {
      // Atualizar (UPDATE)
      const { error } = await supabase
        .from('products')
        .update(productData)
        .eq('id', selectedProductId);

      if (error) Alert.alert('Erro', 'Falha ao atualizar o produto.');
      else Alert.alert('Sucesso', 'Produto atualizado!');
    } else {
      // Criar (INSERT)
      const { error } = await supabase.from('products').insert([productData]);

      if (error) Alert.alert('Erro', 'Falha ao criar o produto.');
      else Alert.alert('Sucesso', 'Produto criado!');
    }

    resetForm();
    fetchProducts();
  };

  const handleDeleteProduct = (productId: number) => {
    Alert.alert(
      'Confirmar Exclusão',
      'Você tem certeza que deseja deletar este produto?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Deletar',
          style: 'destructive',
          onPress: async () => {
            const { error } = await supabase
              .from('products')
              .delete()
              .eq('id', productId);

            if (error) Alert.alert('Erro', 'Falha ao deletar o produto.');
            else {
              Alert.alert('Sucesso', 'Produto deletado.');
              fetchProducts();
            }
          },
        },
      ]
    );
  };

  const handleEditProduct = (product: Product) => {
    setSelectedProductId(product.id);
    setTitle(product.title);
    setPrice(product.price.toString());
    setDescription(product.description || '');
    setImage(product.image);
  };

  const resetForm = () => {
    setSelectedProductId(null);
    setTitle('');
    setPrice('');
    setDescription('');
    setImage('');
  };

  if (loading) {
    return <ActivityIndicator size="large" style={{ marginTop: 50 }} />;
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.form}>
        <Text style={styles.formTitle}>
          {selectedProductId ? 'Editando Produto' : 'Adicionar Novo Produto'}
        </Text>
        <TextInput placeholder="Título do Produto" value={title} onChangeText={setTitle} style={styles.input} />
        <TextInput placeholder="Preço (ex: 29.99)" value={price} onChangeText={setPrice} style={styles.input} keyboardType="numeric" />
        <TextInput placeholder="Descrição" value={description} onChangeText={setDescription} style={styles.input} />
        <TextInput placeholder="URL da Imagem" value={image} onChangeText={setImage} style={styles.input} />
        <Button
          title={selectedProductId ? 'Salvar Alterações' : 'Adicionar Produto'}
          onPress={handleAddOrUpdateProduct}
        />
        {selectedProductId && <Button title="Cancelar Edição" onPress={resetForm} color="gray" />}
      </View>

      <Text style={styles.listTitle}>Lista de Produtos</Text>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        scrollEnabled={false} // A ScrollView principal já cuida da rolagem
        renderItem={({ item }) => (
          <View style={styles.productItem}>
            <View style={styles.productInfo}>
              <Text style={styles.productTitle}>{item.title}</Text>
              <Text>R$ {item.price}</Text>
            </View>
            <View style={styles.productActions}>
              <Button title="Editar" onPress={() => handleEditProduct(item)} />
              <Button title="Excluir" onPress={() => handleDeleteProduct(item.id)} color="red" />
            </View>
          </View>
        )}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 10 },
    form: { backgroundColor: '#fff', padding: 15, borderRadius: 8, marginBottom: 20, elevation: 2 },
    formTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
    input: { height: 40, borderColor: 'gray', borderWidth: 1, marginBottom: 12, paddingHorizontal: 8 },
    listTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
    productItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 10, borderBottomWidth: 1, borderBottomColor: '#ccc' },
    productInfo: { flex: 1 },
    productTitle: { fontWeight: 'bold' },
    productActions: { flexDirection: 'row', gap: 5 },
});