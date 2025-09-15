import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import Button from "../../components/Button";
import TopBackground from "../../components/TopBackground";
import { 
  Container, 
  ContainerUsers, 
  CardUsers, 
  TrashIcon, 
  Title, 
  AvatarUser 
} from "./styles";
import Trash from '../../assets/trash.svg';

function ListUsers() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function getUsers() {
      const { data } = await api.get('/usuarios');
      setUsers(data);
    }
    getUsers();
  }, []);


async function deleteUsers(id) {
  try {
    if (window.confirm("Tem certeza que deseja excluir este usuário?")) {
      await api.delete(`/usuarios/${String(id)}`);

      setUsers((prevUsers) => prevUsers.filter((user) => user.id !== id));
    }
  } catch (error) {
    console.error("Erro ao deletar usuário:", error);
  }
}

  return (
    <Container>
      <TopBackground />
      <Title> Lista de Usuários</Title>

      <ContainerUsers>
        {users.map((user) => (
          <CardUsers key={user.id}>
            <AvatarUser src={`https://avatar.iran.liara.run/public?username=${user.id}`} />
            <div>
              <h3>{user.name}</h3>
              <p>{user.age}</p>
              <p>{user.email}</p>
            </div>
            <TrashIcon src={Trash} alt="icone-lixo" onClick={() => deleteUsers(user.id)}/>
          </CardUsers>
        ))}
      </ContainerUsers>

      <Button type="button" onClick={() => navigate("/")}>
        Voltar
      </Button>
    </Container>
  );
}

export default ListUsers;
