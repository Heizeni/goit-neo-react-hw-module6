import { useDispatch } from 'react-redux';
import { deleteContact } from '../../redux/contactsSlice';
import css from './Contact.module.css';

export default function Contact({ data }) {
  const dispatch = useDispatch();

  const handleDelete = () => {
    dispatch(deleteContact(data.id));
  };

  return (
    <div className={css.card}>
      <div className={css.info}>
        <p className={css.text}>{data.name}</p>
        <p className={css.text}>{data.number}</p>
      </div>

      <button className={css.button} onClick={handleDelete}>
        Delete
      </button>
    </div>
  );
}