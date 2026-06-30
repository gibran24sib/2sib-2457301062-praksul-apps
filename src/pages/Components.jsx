import Alert from '../components/Alert.jsx'
import Avatar from '../components/Avatar.jsx'
import Badge from '../components/Badge.jsx'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import Container from '../components/Container.jsx'
import FeatureSection from '../components/FeatureSection.jsx'
import Footer from '../components/Footer.jsx'
import HeroSection from '../components/HeroSection.jsx'
import InputField from '../components/InputField.jsx'
import Loading from '../components/Loading.jsx'
import Modal from '../components/Modal.jsx'
import ProductCard from '../components/ProductCard.jsx'
import ProductSection from '../components/ProductSection.jsx'
import SelectField from '../components/SelectField.jsx'
import Table from '../components/Table.jsx'
import TextArea from '../components/TextArea.jsx'

const products = [
  {
    id: 1,
    name: 'Laptop Asus',
    category: 'Elektronik',
    price: 'Rp 8.000.000',
  },
  {
    id: 2,
    name: 'Sepatu Sport',
    category: 'Fashion',
    price: 'Rp 450.000',
  },
  {
    id: 3,
    name: 'Jam Tangan',
    category: 'Aksesoris',
    price: 'Rp 799.000',
  },
]

const headers = ['No', 'Nama Produk', 'Kategori', 'Harga', 'Aksi']

function Components() {
  return (
    <main className="content">
      <input className="search" type="search" placeholder="Search Here..." />

      <section className="page-heading">
        <h1>Components</h1>
        <p className="breadcrumb">Dashboard / Components</p>
      </section>

      <section className="basic-component">
        <h2 className="section-title">Basic Components</h2>

        <div className="component-preview">
          <Button type="primary">Primary</Button>
          <Button type="secondary">Secondary</Button>
          <Button type="success">Success</Button>
          <Button type="danger">Danger</Button>
          <Button type="warning">Warning</Button>
        </div>

        <div className="component-preview">
          <Badge type="primary">Primary</Badge>
          <Badge type="secondary">Secondary</Badge>
          <Badge type="success">Active</Badge>
          <Badge type="danger">Inactive</Badge>
        </div>

        <div className="component-preview">
          <Avatar name="Budi" />
          <Avatar name="Siti" />
          <Avatar name="Ahmad" />
        </div>

        <Card>
          <h3>Card Title</h3>
          <p>This is a simple card component.</p>
        </Card>

        <ProductCard
          image="https://images.unsplash.com/photo-1542291026-7eec264c27ff"
          title="Sepatu Sport"
          category="Fashion"
          price="Rp 450.000"
          description="Sepatu sport modern dan nyaman."
        />

        <Table headers={headers}>
          {products.map((product, index) => (
            <tr key={product.id}>
              <td>{index + 1}</td>
              <td>{product.name}</td>
              <td>{product.category}</td>
              <td>{product.price}</td>
              <td>
                <Button type="primary">Detail</Button>
              </td>
            </tr>
          ))}
        </Table>
      </section>

      <section className="basic-component">
        <h2 className="section-title">Form Components</h2>

        <div className="component-preview form-preview">
          <InputField label="Nama" placeholder="Masukkan nama" />
          <TextArea label="Alamat" placeholder="Masukkan alamat" />
          <SelectField label="Kategori" options={['Elektronik', 'Fashion', 'Makanan']} />
        </div>
      </section>

      <section className="basic-component">
        <h2 className="section-title">Feedback Components</h2>

        <div className="component-preview feedback-preview">
          <Alert message="Data berhasil disimpan." />
          <Modal title="Informasi">Ini adalah contoh modal.</Modal>
          <Loading />
        </div>
      </section>

      <section className="basic-component">
        <h2 className="section-title">Section Components</h2>

        <div className="section-preview">
          <HeroSection />
          <FeatureSection />
          <ProductSection />
        </div>

        <Container>
          <h3>Container Component</h3>
          <p>Komponen pembungkus konten dengan max-width dan padding.</p>
        </Container>

        <Footer />
      </section>
    </main>
  )
}

export default Components

